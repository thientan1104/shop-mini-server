import { z } from "zod";
const email = z
  .string()
  .trim()
  .toLowerCase()
  .email("Email không hợp lệ")
  .max(150);
const password = z
  .string()
  .min(8, "Mật khẩu tối thiểu 8 ký tự")
  .regex(/[A-Za-z]/, "Mật khẩu phải có chữ")
  .regex(/[0-9]/, "Mật khẩu phải có số")
  .refine((v) => Buffer.byteLength(v) <= 72, "Mật khẩu tối đa 72 byte");
export const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Tên tối thiểu 2 ký tự").max(100),
  email,
  password,
});
export const loginSchema = z.object({ email, password: z.string().min(1) });
export const passwordSchema = z.object({
  oldPassword: z.string().min(1),
  newPassword: password,
});
