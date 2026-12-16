import { z } from "zod";
import { create } from "./models/account.model.js";
import pool from "./db.js";
import { register } from "./validators/shop.schema.js";

try {
  const result = register.safeParse({
    fullName: "Quản trị Shop đồ chơi",
    email: process.env.TOY_ADMIN_EMAIL,
    password: process.env.TOY_ADMIN_PASSWORD,
  });
  if (!result.success) {
    throw new Error("Cần TOY_ADMIN_EMAIL hợp lệ và TOY_ADMIN_PASSWORD từ 8 đến 128 ký tự.");
  }
  const user = await create(result.data, "admin");
  console.log(`Đã tạo tài khoản quản trị #${user.id}`);
} catch (error) {
  console.error(error.code === "ER_DUP_ENTRY" ? "Email đã được sử dụng." : error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
