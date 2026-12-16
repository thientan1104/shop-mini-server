import bcrypt from "bcryptjs";
import * as User from "../models/user.model.js";
import { session } from "../middlewares/auth.js";
import { HttpError } from "../utils/HttpError.js";
export async function register(req, res) {
  const { fullName, email, password } = req.valid.body;
  try {
    const user = await User.create(
      fullName,
      email,
      await bcrypt.hash(password, 10),
    );
    res.status(201).json(session(user));
  } catch (e) {
    if (e.code === "ER_DUP_ENTRY")
      throw new HttpError(409, "Email đã được đăng ký");
    throw e;
  }
}
export async function login(req, res) {
  const { email, password } = req.valid.body;
  const row = await User.byEmail(email);
  if (!row || !(await bcrypt.compare(password, row.password_hash)))
    throw new HttpError(401, "Email hoặc mật khẩu không đúng");
  res.json(session(await User.byId(row.id)));
}
export async function password(req, res) {
  const { oldPassword, newPassword } = req.valid.body;
  const row = await User.byEmail(req.user.email);
  if (!(await bcrypt.compare(oldPassword, row.password_hash)))
    throw new HttpError(400, "Mật khẩu cũ không đúng");
  await User.changePassword(row.id, await bcrypt.hash(newPassword, 10));
  res.status(204).end();
}
