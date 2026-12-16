import { randomBytes, scrypt as derive, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import pool from "../db.js";
import { HttpError } from "../../../src/utils/HttpError.js";

const scrypt = promisify(derive);
const fields = "id, full_name AS fullName, email, phone, role, is_active AS isActive";

export async function create({ email, password, fullName }, role = "customer") {
  const salt = randomBytes(16).toString("hex");
  const key = await scrypt(password, salt, 64);
  const [result] = await pool.query(
    "INSERT INTO users (email, password_hash, full_name, role) VALUES (?, ?, ?, ?)",
    [email, salt + ":" + key.toString("hex"), fullName, role],
  );
  return find(result.insertId);
}

export async function authenticate({ email, password }) {
  const [[user]] = await pool.query("SELECT id, password_hash FROM users WHERE email = ? AND is_active = TRUE", [email]);
  const [salt, hash] = user?.password_hash.split(":") ?? ["missing-user", "00".repeat(64)];
  const candidate = await scrypt(password, salt, 64);
  if (!hash || !/^[a-f0-9]{128}$/.test(hash) || !timingSafeEqual(candidate, Buffer.from(hash, "hex")) || !user) {
    throw new HttpError(401, "Email hoặc mật khẩu không đúng");
  }
  return find(user.id);
}

export async function find(id) {
  const [[user]] = await pool.query(`SELECT ${fields} FROM users WHERE id = ?`, [id]);
  return user;
}

export async function list() {
  const [users] = await pool.query(`SELECT ${fields} FROM users ORDER BY id`);
  return users;
}

export async function update(id, { fullName, phone, isActive }) {
  const assignments = { full_name: fullName, phone, is_active: isActive };
  const entries = Object.entries(assignments).filter(([, value]) => value !== undefined);
  const [result] = await pool.query(
    `UPDATE users SET ${entries.map(([column]) => `${column} = ?`).join(", ")} WHERE id = ?`,
    [...entries.map(([, value]) => value), id],
  );
  return result.affectedRows ? find(id) : undefined;
}

export async function remove(id) {
  const [result] = await pool.query("DELETE FROM users WHERE id = ?", [id]);
  return result.affectedRows > 0;
}
