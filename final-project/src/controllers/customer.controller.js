import * as Customer from "../models/customer.model.js";

export async function getCart(req, res) {
  res.json(await Customer.getCart(req.user.id));
}
export async function setCartLine(req, res) {
  res.json(await Customer.setCartLine(req.user.id, req.valid.params.productId, req.valid.body.quantity));
}
export async function removeCartLine(req, res) {
  await Customer.removeCartLine(req.user.id, req.valid.params.productId);
  res.status(204).end();
}
export async function getAddresses(req, res) {
  res.json(await Customer.getAddresses(req.user.id));
}
export async function createAddress(req, res) {
  res.status(201).json(await Customer.saveAddress(req.user.id, req.valid.body));
}
export async function updateAddress(req, res) {
  res.json(await Customer.saveAddress(req.user.id, req.valid.body, req.valid.params.id));
}
export async function removeAddress(req, res) {
  await Customer.removeAddress(req.user.id, req.valid.params.id);
  res.status(204).end();
}
