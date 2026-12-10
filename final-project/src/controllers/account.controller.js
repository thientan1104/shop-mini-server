import { randomBytes, createHash } from "node:crypto";
import * as Account from "../models/account.model.js";
import { HttpError } from "../../../src/utils/HttpError.js";

const sessions = new Map();
const key = (token) => createHash("sha256").update(token).digest("hex");

export async function register(req, res) {
  res.status(201).json(await Account.create(req.valid.body));
}

export async function login(req, res) {
  const user = await Account.authenticate(req.valid.body);
  const now = Date.now();
  for (const [hash, session] of sessions) {
    if (session.expiresAt <= now) sessions.delete(hash);
  }
  const token = randomBytes(32).toString("base64url");
  sessions.set(key(token), { userId: user.id, expiresAt: now + 3600000 });
  res.set("Cache-Control", "no-store").json({ token, user });
}

export async function requireUser(req, _res, next) {
  const token = req.get("Authorization")?.match(/^Bearer ([\w-]{43})$/i)?.[1];
  const session = token && sessions.get(key(token));
  const user = session?.expiresAt > Date.now() && await Account.find(session.userId);
  if (!user?.isActive) throw new HttpError(401, "Bạn cần đăng nhập");
  req.user = user;
  next();
}

export function requireAdmin(req, _res, next) {
  if (req.user.role !== "admin") throw new HttpError(403, "Cần quyền quản trị");
  next();
}

export async function list(req, res) {
  res.json(await Account.list());
}

export async function detail(req, res) {
  const user = await Account.find(req.valid.params.id);
  if (!user) throw new HttpError(404, "Không tìm thấy tài khoản");
  res.json(user);
}

export async function update(req, res) {
  const id = req.valid.params.id;
  if (id === req.user.id && req.valid.body.isActive === false) {
    throw new HttpError(409, "Không thể khóa tài khoản đang sử dụng");
  }
  const user = await Account.update(id, req.valid.body);
  if (!user) throw new HttpError(404, "Không tìm thấy tài khoản");
  res.json(user);
}

export async function remove(req, res) {
  const id = req.valid.params.id;
  if (id === req.user.id) throw new HttpError(409, "Không thể xóa tài khoản đang sử dụng");
  if (!await Account.remove(id)) throw new HttpError(404, "Không tìm thấy tài khoản");
  res.status(204).end();
}
