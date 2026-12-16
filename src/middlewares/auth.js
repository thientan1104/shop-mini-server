import jwt from "jsonwebtoken";
import { byId } from "../models/user.model.js";
const secret = process.env.JWT_SECRET;
if (!secret || secret.trim().length < 32)
  throw Error("Thiếu JWT_SECRET ngẫu nhiên dài ít nhất 32 ký tự");
export function session(user) {
  return {
    user,
    token: jwt.sign({ sub: String(user.id), role: user.role }, secret, {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
      algorithm: "HS256",
    }),
  };
}
export async function requireAuth(req, res, next) {
  const token = req.get("Authorization")?.match(/^Bearer (\S+)$/i)?.[1];
  let payload;
  try {
    payload = jwt.verify(token, secret, { algorithms: ["HS256"] });
  } catch {
    return res.status(401).json({ message: "Vui lòng đăng nhập lại" });
  }
  // Đọc quyền hiện tại từ MySQL, không nhận userId từ trình duyệt.
  req.user = await byId(Number(payload.sub));
  if (!req.user)
    return res.status(401).json({ message: "Tài khoản không tồn tại" });
  next();
}
export const requireRole = (role) => (req, res, next) =>
  req.user.role === role
    ? next()
    : res.status(403).json({ message: "Bạn không có quyền truy cập" });
