import { Router } from "express";
import { z } from "zod";
import { validate } from "../../../src/middlewares/validate.js";
import * as Account from "../controllers/account.controller.js";
import * as Catalog from "../controllers/catalog.controller.js";
import * as Customer from "../controllers/customer.controller.js";
import * as Order from "../controllers/order.controller.js";
import { brands, categories, products } from "../models/catalog.model.js";
import * as schema from "../validators/shop.schema.js";

const router = Router();
const params = validate(z.object({ id: schema.id }), "params");
const productQuery = validate(schema.productsQuery, "query");
const orderQuery = validate(schema.orderQuery, "query");
const productParams = validate(schema.productParams, "params");

router.get("/categories", Catalog.list(categories, false));
router.get("/categories/:id", params, Catalog.detail(categories, false));
router.get("/brands", Catalog.list(brands, false));
router.get("/brands/:id", params, Catalog.detail(brands, false));
router.get("/products", productQuery, Catalog.list(products, false));
router.get("/products/:id", params, Catalog.detail(products, false));
router.post("/auth/register", validate(schema.register), Account.register);
router.post("/auth/login", validate(schema.login), Account.login);

router.use(["/cart", "/addresses", "/orders", "/admin"], Account.requireUser);
router.get("/cart", Customer.getCart);
router.put("/cart/items/:productId", productParams, validate(schema.cartLine), Customer.setCartLine);
router.delete("/cart/items/:productId", productParams, Customer.removeCartLine);
router.get("/addresses", Customer.getAddresses);
router.post("/addresses", validate(schema.address), Customer.createAddress);
router.patch("/addresses/:id", params, validate(schema.patch(schema.address)), Customer.updateAddress);
router.delete("/addresses/:id", params, Customer.removeAddress);
router.get("/orders", orderQuery, Order.list(false));
router.get("/orders/:id", params, Order.detail(false));
router.post("/orders", validate(schema.checkout), Order.checkout);

router.use("/admin", Account.requireAdmin);

for (const [resource, body, query] of [
  [categories, schema.category, []],
  [brands, schema.brand, []],
  [products, schema.product, [productQuery]],
]) {
  const path = "/admin/" + resource.table;
  router.get(path, ...query, Catalog.list(resource, true));
  router.get(path + "/:id", params, Catalog.detail(resource, true));
  router.post(path, validate(body), Catalog.create(resource));
  router.patch(path + "/:id", params, validate(schema.patch(body)), Catalog.update(resource));
  router.delete(path + "/:id", params, Catalog.remove(resource));
}

router.get("/admin/users", Account.list);
router.get("/admin/users/:id", params, Account.detail);
router.patch("/admin/users/:id", params, validate(schema.patch(schema.updateUser)), Account.update);
router.delete("/admin/users/:id", params, Account.remove);
router.get("/admin/orders", orderQuery, Order.list(true));
router.get("/admin/orders/:id", params, Order.detail(true));
router.patch("/admin/orders/:id/status", params, validate(schema.orderStatus), Order.updateStatus);
router.patch("/admin/orders/:id/payment", params, validate(schema.payment), Order.updatePayment);
router.delete("/admin/orders/:id", params, Order.remove);

export default router;
