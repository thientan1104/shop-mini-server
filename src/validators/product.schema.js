import { z } from "zod";

const maxInt = 2147483647;
const maxUnsignedInt = 4294967295;

export const productSchema = z.object({
  name: z.string().trim().min(2, "Tên sản phẩm tối thiểu 2 ký tự").max(200),
  price: z.coerce.number().int().min(0, "Giá không được âm").max(maxUnsignedInt),
  stock: z.coerce.number().int().min(0, "Tồn kho không được âm").max(maxUnsignedInt).default(0),
  categoryId: z.coerce.number({ error: "Chưa chọn danh mục" }).int().positive("Chưa chọn danh mục").max(maxInt),
  details: z.string().trim().max(200).default(""),
  image: z.string().trim().max(500).default(""),
  description: z.string().trim().max(2000).default(""),
});

export const productQuerySchema = z.object({
  inStock: z.literal("1").optional(),
  keyword: z.string().trim().optional(),
  categoryId: z.coerce.number().int().positive().max(maxInt).optional(),
  sort: z.enum(["newest", "price_asc", "price_desc"]).default("newest"),
  page: z.coerce.number().int().min(1).max(maxInt).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

export const idParamSchema = z.object({
  id: z.coerce.number().int().positive("id phải là số nguyên dương").max(maxInt),
});
