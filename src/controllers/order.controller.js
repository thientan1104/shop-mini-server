import * as Order from "../models/order.model.js";
import { HttpError } from "../utils/HttpError.js";

export async function getAll(req, res) {
  res.json(await Order.findAll(req.valid.query));
}

export async function updateStatus(req, res) {
  res.json(
    await Order.updateStatus(req.valid.params.id, req.valid.body.status),
  );
}

export async function create(req, res) {
  const order = await Order.create({ ...req.valid.body, userId: req.user.id });
  res.status(201).json(order);
}

export async function getById(req, res) {
  const order = await Order.findById(req.valid.params.id);
  if (!order || (req.user.role !== "admin" && order.userId !== req.user.id))
    throw new HttpError(404, "Không tìm thấy đơn hàng");
  res.json(order);
}

export async function mine(req, res) {
  res.json(await Order.findMine(req.user.id));
}
