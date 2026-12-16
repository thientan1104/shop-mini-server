import bcrypt from "bcryptjs";
import pool from "./config/db.js";
import { create } from "./models/user.model.js";
import { registerSchema } from "./validators/auth.schema.js";
const [
  email,
  password = process.env.ADMIN_PASSWORD,
  fullName = "Quản trị viên",
] = process.argv.slice(2);
const input = registerSchema.safeParse({ email, password, fullName });
try {
  if (!input.success)
    throw Error("Cần email hợp lệ và mật khẩu từ 8 ký tự gồm chữ và số");
  await create(
    input.data.fullName,
    input.data.email,
    await bcrypt.hash(password, 10),
    "admin",
  );
  console.log("Đã tạo quản trị viên");
} catch (e) {
  console.error(
    e.code === "ER_DUP_ENTRY" ? "Email đã được sử dụng" : e.code || e.message,
  );
  process.exitCode = 1;
} finally {
  await pool.end();
}
