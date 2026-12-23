import pool from "../config/db.js";
import { HttpError } from "../utils/HttpError.js";

// Tạo đơn hàng trong một TRANSACTION: hoặc tất cả thành công, hoặc không có gì thay đổi
export async function create({
  customerName,
  phone,
  address,
  items,
  userId = null,
}) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    let total = 0;
    const lines = [];
    const quantities = new Map();
    for (const { productId, quantity } of items) {
      quantities.set(productId, (quantities.get(productId) ?? 0) + quantity);
    }
    for (const [productId, quantity] of [...quantities].sort(
      ([a], [b]) => a - b,
    )) {
      // FOR UPDATE: khóa dòng sản phẩm cho tới khi commit, tránh hai người mua cùng lúc
      const [rows] = await conn.query(
        "SELECT id, name, price, stock FROM products WHERE id = ? FOR UPDATE",
        [productId],
      );
      const product = rows[0];
      if (!product)
        throw new HttpError(400, `Sản phẩm #${productId} không tồn tại`);
      if (product.stock < quantity) {
        throw new HttpError(
          409,
          `"${product.name}" chỉ còn ${product.stock} sản phẩm`,
        );
      }
      total += product.price * quantity; // giá lấy từ CSDL, không tin giá client gửi lên
      if (total > 4294967295)
        throw new HttpError(400, "Tổng tiền vượt giới hạn lưu trữ");
      lines.push({ ...product, quantity });
    }

    const [result] = await conn.query(
      `INSERT INTO orders (user_id, customer_name, phone, address, total)
       VALUES (?, ?, ?, ?, ?)`,
      [userId, customerName, phone, address, total],
    );
    const orderId = result.insertId;

    for (const line of lines) {
      await conn.query(
        "INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)",
        [orderId, line.id, line.quantity, line.price],
      );
      await conn.query("UPDATE products SET stock = stock - ? WHERE id = ?", [
        line.quantity,
        line.id,
      ]);
    }

    const order = await findById(orderId, conn);
    await conn.commit();
    return order;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

export async function findById(id, db = pool) {
  const [orders] = await db.query(
    `SELECT id, user_id AS userId, customer_name AS customerName, phone, address,
            total, status, created_at AS createdAt
     FROM orders WHERE id = ?`,
    [id],
  );
  const order = orders[0];
  if (!order) return undefined;

  const [items] = await db.query(
    `SELECT oi.product_id AS productId, p.name, p.image_url AS image, p.details, oi.quantity, oi.unit_price AS unitPrice
     FROM order_items oi JOIN products p ON p.id = oi.product_id
     WHERE oi.order_id = ?`,
    [id],
  );
  return { ...order, items };
}

export async function findAll({ status }) {
  const sql = `SELECT id, customer_name AS customerName, total, status, created_at AS createdAt FROM orders`;
  const [rows] = await pool.query(
    status
      ? `${sql} WHERE status = ? ORDER BY id DESC`
      : `${sql} ORDER BY id DESC`,
    status ? [status] : [],
  );
  return withItems(rows);
}

export async function updateStatus(id, status) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [[order]] = await conn.query(
      "SELECT status FROM orders WHERE id = ? FOR UPDATE",
      [id],
    );
    if (!order) throw new HttpError(404, "Không tìm thấy đơn hàng");
    if (order.status === "cancelled" && status !== "cancelled") {
      throw new HttpError(409, "Đơn đã hủy không thể mở lại");
    }
    if (order.status !== status) {
      const transitions = {
        pending: ["confirmed", "cancelled"],
        confirmed: ["shipping", "cancelled"],
        shipping: ["done", "cancelled"],
        done: [],
        cancelled: [],
      };
      if (!transitions[order.status].includes(status))
        throw new HttpError(409, "Không thể chuyển trạng thái đơn hàng");
      if (status === "cancelled") {
        const [items] = await conn.query(
          "SELECT product_id, SUM(quantity) AS quantity FROM order_items WHERE order_id = ? GROUP BY product_id ORDER BY product_id",
          [id],
        );
        for (const item of items) {
          await conn.query(
            "UPDATE products SET stock = stock + ? WHERE id = ?",
            [item.quantity, item.product_id],
          );
        }
      }
      await conn.query("UPDATE orders SET status = ? WHERE id = ?", [
        status,
        id,
      ]);
    }
    const result = await findById(id, conn);
    await conn.commit();
    return result;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

export async function findMine(id) {
  const [rows] = await pool.execute(
    "SELECT id,total,status,created_at AS createdAt FROM orders WHERE user_id=? ORDER BY id DESC",
    [id],
  );
  return withItems(rows);
}

async function withItems(rows) {
  if (!rows.length) return rows;
  const [items] = await pool.query(
    `SELECT oi.order_id AS orderId, oi.product_id AS productId, p.name, p.image_url AS image,
            p.details, oi.quantity, oi.unit_price AS unitPrice
     FROM order_items oi JOIN products p ON p.id = oi.product_id
     WHERE oi.order_id IN (?) ORDER BY oi.order_id, oi.product_id`,
    [rows.map(row => row.id)]
  );
  const orders = new Map(rows.map(row => [row.id, { ...row, items: [] }]));
  for (const { orderId, ...item } of items) orders.get(orderId).items.push(item);
  return [...orders.values()];
}
