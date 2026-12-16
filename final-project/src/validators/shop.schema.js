import { z } from "zod";

export const id = z.coerce.number().int().positive().max(2147483647);
const text = (max) => z.string().trim().min(1).max(max);
const slug = (max) => text(max).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const stock = z.number().int().min(0).max(4294967295);
const money = z.number().int().min(0).max(99999999999999);
export const productParams = z.object({ productId: id });
export const category = z.object({ name: text(120), slug: slug(140), parentId: id.nullable().optional() });
export const brand = z.object({ name: text(120), slug: slug(140), logoUrl: text(500).nullable().optional() });
export const product = z.object({
  categoryId: id, brandId: id.nullable().optional(), sku: text(60), slug: slug(160), name: text(200),
  description: text(4000).nullable().optional(), costPrice: money.nullable().optional(),
  price: money, stock: stock.optional(), minAgeMonths: stock, maxAgeMonths: stock.nullable().optional(),
  material: text(120).nullable().optional(), safetyWarning: text(4000).nullable().optional(),
  isActive: z.boolean().optional(),
});
export const productsQuery = z.object({
  keyword: text(200).optional(), category: slug(140).optional(), ageMonths: z.coerce.number().int().nonnegative().optional(),
  minPrice: z.coerce.number().int().nonnegative().optional(), maxPrice: z.coerce.number().int().nonnegative().optional(),
  page: z.coerce.number().int().min(1).max(1000000).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});
export const login = z.object({ email: z.email().max(254).transform((value) => value.toLowerCase()), password: z.string().min(8).max(128) });
export const register = login.extend({ fullName: text(120) });
export const updateUser = z.object({
  fullName: text(120).optional(), phone: text(20).nullable().optional(), isActive: z.boolean().optional(),
});
export const address = z.object({
  recipientName: text(120), phone: text(20), addressLine: text(250), ward: text(120),
  province: text(120), isDefault: z.boolean().optional(),
});
export const cartLine = z.object({ quantity: z.number().int().min(1).max(99) });
export const checkout = z.object({ addressId: id });
const status = z.enum(["pending", "confirmed", "shipping", "done", "cancelled"]);
export const orderStatus = z.object({ status });
export const orderQuery = z.object({ status: status.optional() });
export const payment = z.object({ paymentStatus: z.enum(["unpaid", "paid"]) });
export const patch = (schema) => schema.partial().refine((value) => Object.keys(value).length > 0, "Cần ít nhất một trường để cập nhật");
