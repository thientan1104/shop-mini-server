import * as Order from "../models/order.model.js";

export const list = (admin) => async (req, res) => {
  res.json(await Order.list(admin ? undefined : req.user.id, req.valid.query.status));
};
export const detail = (admin) => async (req, res) => {
  res.json(await Order.detail(req.valid.params.id, admin ? undefined : req.user.id));
};
export async function checkout(req, res) {
  res.status(201).json(await Order.checkout(req.user.id, req.valid.body.addressId));
}
export async function updateStatus(req, res) {
  res.json(await Order.updateStatus(req.valid.params.id, req.valid.body.status));
}
export async function updatePayment(req, res) {
  res.json(await Order.updatePayment(req.valid.params.id, req.valid.body.paymentStatus));
}
export async function remove(req, res) {
  await Order.remove(req.valid.params.id);
  res.status(204).end();
}
