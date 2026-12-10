import { products, generateId } from "../data/products.js";

function nonNegativeInteger(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

function validProduct({ name, price, category, stock, details, image, description }) {
  return typeof name === "string" && name.trim() !== "" &&
    typeof category === "string" && category.trim() !== "" &&
    nonNegativeInteger(price) && nonNegativeInteger(stock) &&
    typeof details === "string" && typeof image === "string" && typeof description === "string";
}

function productIndex(id) {
  return products.findIndex((product) => product.id === Number(id));
}

function notFound(res) {
  return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
}

function invalidProduct(res) {
  return res.status(400).json({ message: "Thiếu name, category hoặc price/stock không hợp lệ" });
}

function objectBody(body) {
  return body !== null && typeof body === "object" && !Array.isArray(body);
}

export function getAll(req, res) {
  const { keyword = "", category } = req.query;
  if (typeof keyword !== "string" || (category !== undefined && typeof category !== "string")) {
    return res.status(400).json({ message: "keyword và category phải là chuỗi" });
  }
  const term = keyword.trim().toLowerCase();
  return res.json(products.filter((product) =>
    product.name.toLowerCase().includes(term) && (!category || product.category === category),
  ));
}

export function getById(req, res) {
  const product = products[productIndex(req.params.id)];
  return product ? res.json(product) : notFound(res);
}

export function create(req, res) {
  if (!objectBody(req.body)) return invalidProduct(res);
  const { name, price, category, stock = 0, details = "", image = "", description = "" } = req.body;
  const product = { name, price, category, stock, details, image, description };
  if (!validProduct(product)) return invalidProduct(res);

  const created = { id: generateId(), ...product };
  products.push(created);
  return res.status(201).json(created);
}

export function update(req, res) {
  const index = productIndex(req.params.id);
  if (index === -1) return notFound(res);
  if (!objectBody(req.body)) return invalidProduct(res);

  const previous = products[index];
  const updated = { ...previous };
  for (const field of ["name", "price", "category", "stock", "details", "image", "description"]) {
    if (Object.hasOwn(req.body, field)) updated[field] = req.body[field];
  }
  if (!validProduct(updated)) return invalidProduct(res);

  products[index] = updated;
  return res.json(updated);
}

export function updateStock(req, res) {
  const index = productIndex(req.params.id);
  if (index === -1) return notFound(res);

  const body = req.body;
  if (!objectBody(body) || Object.keys(body).length !== 1 || !nonNegativeInteger(body.stock)) {
    return res.status(400).json({ message: "Chỉ nhận stock là số nguyên không âm" });
  }

  products[index].stock = body.stock;
  return res.json(products[index]);
}

export function remove(req, res) {
  const index = productIndex(req.params.id);
  if (index === -1) return notFound(res);

  products.splice(index, 1);
  return res.status(204).end();
}
