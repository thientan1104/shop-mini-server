import { randomUUID } from "node:crypto";
import pool, { transaction } from "../db.js";
import { findAddress, lockCustomer } from "./customer.model.js";
import { HttpError } from "../../../src/utils/HttpError.js";

const taxBasisPoints = BigInt(process.env.TOY_TAX_BPS || 0);
const configuredShipping = BigInt(process.env.TOY_SHIPPING_FEE || 0);
const moneyLimit = 99999999999999n;
if (taxBasisPoints < 0n || taxBasisPoints > 10000n || configuredShipping < 0n || configuredShipping > moneyLimit) {
  throw new Error("TOY_TAX_BPS hoặc TOY_SHIPPING_FEE không hợp lệ");
}
const fields = `id, order_code AS orderCode, user_id AS userId, customer_name AS customerName, phone, address,
                subtotal, tax_total AS taxTotal, shipping_fee AS shippingFee, total, payment_method AS paymentMethod,
                payment_status AS paymentStatus, status, created_at AS createdAt`;

export async function list(userId, status) {
  const where = [];
  const params = [];
  if (userId !== undefined) { where.push("user_id = ?"); params.push(userId); }
  if (status) { where.push("status = ?"); params.push(status); }
  const [rows] = await pool.query(
    `SELECT ${fields} FROM orders ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY id DESC`, params,
  );
  return rows;
}

export async function detail(id, userId, db = pool) {
  const [[order]] = await db.query(
    `SELECT ${fields} FROM orders WHERE id = ?${userId === undefined ? "" : " AND user_id = ?"}`,
    userId === undefined ? [id] : [id, userId],
  );
  if (!order) throw new HttpError(404, "Không tìm thấy đơn hàng");
  const [items] = await db.query(
    `SELECT product_id AS productId, product_name AS productName, quantity, unit_price AS unitPrice,
            tax_rate AS taxRate, tax_amount AS taxAmount FROM order_items WHERE order_id = ? ORDER BY id`, [id],
  );
  return { ...order, items };
}

export async function checkout(userId, addressId) {
  return transaction(async (conn) => {
    await lockCustomer(conn, userId);
    const address = await findAddress(userId, addressId, conn);
    const [items] = await conn.query(
      `SELECT i.product_id AS productId, i.quantity FROM carts c
       JOIN cart_items i ON i.cart_id = c.id WHERE c.user_id = ? ORDER BY i.product_id`, [userId],
    );
    if (!items.length) throw new HttpError(400, "Giỏ hàng đang trống");

    let subtotal = 0n;
    let taxTotal = 0n;
    const lines = [];
    for (const { productId, quantity } of items) {
      const [[product]] = await conn.query(
        "SELECT name, price, stock, is_active FROM products WHERE id = ? FOR UPDATE", [productId],
      );
      if (!product?.is_active) throw new HttpError(409, "Có sản phẩm đã ngừng bán");
      if (product.stock < quantity) throw new HttpError(409, `"${product.name}" chỉ còn ${product.stock} sản phẩm`);
      const lineTotal = BigInt(product.price) * BigInt(quantity);
      const tax = (lineTotal * taxBasisPoints + 5000n) / 10000n;
      subtotal += lineTotal;
      taxTotal += tax;
      lines.push({ productId, quantity, product, tax });
    }
    const total = subtotal + taxTotal + configuredShipping;
    if (total > moneyLimit) throw new HttpError(400, "Tổng tiền vượt giới hạn lưu trữ");
    const code = "TOY-" + randomUUID().replaceAll("-", "").slice(0, 24);
    const [result] = await conn.query(
      `INSERT INTO orders (order_code, user_id, customer_name, phone, address, subtotal, tax_total, shipping_fee, total)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [code, userId, address.recipientName, address.phone, [address.addressLine, address.ward, address.province].join(", "),
        String(subtotal), String(taxTotal), String(configuredShipping), String(total)],
    );
    for (const { productId, quantity, product, tax } of lines) {
      await conn.query(
        `INSERT INTO order_items (order_id, product_id, product_name, quantity, unit_price, tax_rate, tax_amount)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [result.insertId, productId, product.name, quantity, product.price, Number(taxBasisPoints) / 100, String(tax)],
      );
      await conn.query("UPDATE products SET stock = stock - ? WHERE id = ?", [quantity, productId]);
    }
    await conn.query("DELETE i FROM cart_items i JOIN carts c ON c.id = i.cart_id WHERE c.user_id = ?", [userId]);
    return detail(result.insertId, userId, conn);
  });
}

async function lockOrder(conn, id) {
  const [[order]] = await conn.query("SELECT status, payment_status FROM orders WHERE id = ? FOR UPDATE", [id]);
  if (!order) throw new HttpError(404, "Không tìm thấy đơn hàng");
  return order;
}

export async function updateStatus(id, status) {
  return transaction(async (conn) => {
    const order = await lockOrder(conn, id);
    if (order.status === "cancelled" && status !== "cancelled") {
      throw new HttpError(409, "Đơn đã hủy không thể mở lại");
    }
    if (order.status !== status) {
      if (status === "cancelled") {
        if (order.payment_status === "paid") throw new HttpError(409, "Cần xử lý thanh toán trước khi hủy đơn");
        const [items] = await conn.query(
          "SELECT product_id, quantity FROM order_items WHERE order_id = ? ORDER BY product_id", [id],
        );
        for (const item of items) {
          await conn.query("UPDATE products SET stock = stock + ? WHERE id = ?", [item.quantity, item.product_id]);
        }
      }
      await conn.query("UPDATE orders SET status = ? WHERE id = ?", [status, id]);
    }
    return detail(id, undefined, conn);
  });
}

export async function updatePayment(id, paymentStatus) {
  return transaction(async (conn) => {
    const order = await lockOrder(conn, id);
    if (order.status === "cancelled" && paymentStatus === "paid") {
      throw new HttpError(409, "Đơn đã hủy không thể ghi nhận thanh toán");
    }
    await conn.query("UPDATE orders SET payment_status = ? WHERE id = ?", [paymentStatus, id]);
    return detail(id, undefined, conn);
  });
}

export async function remove(id) {
  await transaction(async (conn) => {
    const order = await lockOrder(conn, id);
    if (order.status !== "cancelled") throw new HttpError(409, "Chỉ xóa đơn đã hủy");
    await conn.query("DELETE FROM order_items WHERE order_id = ?", [id]);
    await conn.query("DELETE FROM orders WHERE id = ?", [id]);
  });
}
