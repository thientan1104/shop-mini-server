import pool, { transaction } from "../db.js";
import { HttpError } from "../../../src/utils/HttpError.js";

export async function lockCustomer(conn, userId) {
  await conn.query("SELECT id FROM users WHERE id = ? FOR UPDATE", [userId]);
}

export async function getCart(userId, db = pool) {
  const [items] = await db.query(
    `SELECT i.product_id AS productId, p.name, p.price, p.stock, i.quantity
     FROM carts c JOIN cart_items i ON i.cart_id = c.id JOIN products p ON p.id = i.product_id
     WHERE c.user_id = ? ORDER BY i.product_id`, [userId],
  );
  return { items };
}

export async function setCartLine(userId, productId, quantity) {
  return transaction(async (conn) => {
    await lockCustomer(conn, userId);
    const [[product]] = await conn.query("SELECT id FROM products WHERE id = ? AND is_active = TRUE", [productId]);
    if (!product) throw new HttpError(404, "Không tìm thấy sản phẩm");
    await conn.query("INSERT INTO carts (user_id) VALUES (?) ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP", [userId]);
    const [[cart]] = await conn.query("SELECT id FROM carts WHERE user_id = ?", [userId]);
    await conn.query(
      "INSERT INTO cart_items (cart_id, product_id, quantity) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE quantity = ?",
      [cart.id, productId, quantity, quantity],
    );
    return getCart(userId, conn);
  });
}

export async function removeCartLine(userId, productId) {
  await transaction(async (conn) => {
    await lockCustomer(conn, userId);
    await conn.query(
      "DELETE i FROM cart_items i JOIN carts c ON c.id = i.cart_id WHERE c.user_id = ? AND i.product_id = ?",
      [userId, productId],
    );
  });
}

const addressFields = `id, recipient_name AS recipientName, phone, address_line AS addressLine,
                       ward, province, is_default AS isDefault`;

export async function getAddresses(userId) {
  const [rows] = await pool.query(
    `SELECT ${addressFields} FROM user_addresses WHERE user_id = ? ORDER BY is_default DESC, id`, [userId],
  );
  return rows;
}

export async function findAddress(userId, id, db = pool) {
  const [[address]] = await db.query(`SELECT ${addressFields} FROM user_addresses WHERE id = ? AND user_id = ?`, [id, userId]);
  if (!address) throw new HttpError(404, "Không tìm thấy địa chỉ");
  return address;
}

export async function saveAddress(userId, data, id) {
  return transaction(async (conn) => {
    await lockCustomer(conn, userId);
    const current = id ? await findAddress(userId, id, conn) : {};
    const { recipientName, phone, addressLine, ward, province, isDefault = false } = { ...current, ...data };
    if (isDefault) await conn.query("UPDATE user_addresses SET is_default = FALSE WHERE user_id = ?", [userId]);
    const values = [recipientName, phone, addressLine, ward, province, isDefault, userId];
    if (id) {
      await conn.query(
        `UPDATE user_addresses SET recipient_name=?, phone=?, address_line=?, ward=?, province=?, is_default=?
         WHERE user_id=? AND id=?`, [...values, id],
      );
      return findAddress(userId, id, conn);
    }
    const [result] = await conn.query(
      `INSERT INTO user_addresses (recipient_name, phone, address_line, ward, province, is_default, user_id)
       VALUES (?, ?, ?, ?, ?, ?, ?)`, values,
    );
    return findAddress(userId, result.insertId, conn);
  });
}

export async function removeAddress(userId, id) {
  await transaction(async (conn) => {
    await lockCustomer(conn, userId);
    const [result] = await conn.query("DELETE FROM user_addresses WHERE user_id = ? AND id = ?", [userId, id]);
    if (!result.affectedRows) throw new HttpError(404, "Không tìm thấy địa chỉ");
  });
}
