import pool from "../config/db.js";
export async function byEmail(email) {
  const [[row]] = await pool.execute(
    "SELECT id,full_name AS fullName,email,role,password_hash FROM users WHERE email=?",
    [email],
  );
  return row;
}
export async function byId(id) {
  const [[row]] = await pool.execute(
    "SELECT id,full_name AS fullName,email,role FROM users WHERE id=?",
    [id],
  );
  return row;
}
export async function create(fullName, email, hash, role = "customer") {
  const [result] = await pool.execute(
    "INSERT INTO users(full_name,email,password_hash,role) VALUES(?,?,?,?)",
    [fullName, email, hash, role],
  );
  return byId(result.insertId);
}
export async function changePassword(id, hash) {
  await pool.execute("UPDATE users SET password_hash=? WHERE id=?", [hash, id]);
}
