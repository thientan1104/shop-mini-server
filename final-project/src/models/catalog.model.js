import pool from "../db.js";
import { HttpError } from "../../../src/utils/HttpError.js";

export const categories = {
  table: "categories",
  fields: { name: "name", slug: "slug", parentId: "parent_id" },
};
export const brands = {
  table: "brands",
  fields: { name: "name", slug: "slug", logoUrl: "logo_url" },
};
export const products = {
  table: "products",
  fields: {
    categoryId: "category_id", brandId: "brand_id", sku: "sku", slug: "slug", name: "name",
    description: "description", costPrice: "cost_price", price: "price", stock: "stock",
    minAgeMonths: "min_age_months", maxAgeMonths: "max_age_months", material: "material",
    safetyWarning: "safety_warning", isActive: "is_active",
  },
};

function selectFields(resource, isAdmin) {
  return Object.entries(resource.fields)
    .filter(([key]) => isAdmin || key !== "costPrice")
    .map(([key, column]) => `t.${column} AS \`${key}\``)
    .join(", ");
}

export async function list(resource, query, isAdmin) {
  const fields = selectFields(resource, isAdmin);
  if (resource !== products) {
    const [rows] = await pool.query(`SELECT t.id, ${fields} FROM ${resource.table} t ORDER BY t.name, t.id`);
    return rows;
  }
  const conditions = [];
  const values = [];
  const { keyword, category, ageMonths, minPrice, maxPrice, page, limit } = query;
  if (!isAdmin) conditions.push("t.is_active = TRUE");
  if (keyword) { conditions.push("t.name LIKE ?"); values.push(`%${keyword}%`); }
  if (category) { conditions.push("c.slug = ?"); values.push(category); }
  if (ageMonths !== undefined) {
    conditions.push("t.min_age_months <= ? AND (t.max_age_months IS NULL OR t.max_age_months >= ?)");
    values.push(ageMonths, ageMonths);
  }
  if (minPrice !== undefined) { conditions.push("t.price >= ?"); values.push(minPrice); }
  if (maxPrice !== undefined) { conditions.push("t.price <= ?"); values.push(maxPrice); }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const source = `FROM products t JOIN categories c ON c.id = t.category_id ${where}`;
  const [[{ total }]] = await pool.query(`SELECT COUNT(*) AS total ${source}`, values);
  const [items] = await pool.query(
    `SELECT t.id, ${fields}, c.name AS category ${source} ORDER BY t.id DESC LIMIT ? OFFSET ?`,
    [...values, limit, (page - 1) * limit],
  );
  return { items, total, page, totalPages: Math.max(1, Math.ceil(total / limit)) };
}

export async function find(resource, id, isAdmin) {
  const fields = selectFields(resource, isAdmin);
  const active = resource === products && !isAdmin ? " AND t.is_active = TRUE" : "";
  const [[row]] = await pool.query(
    `SELECT t.id, ${fields} FROM ${resource.table} t WHERE t.id = ?${active}`, [id],
  );
  if (!row) throw new HttpError(404, "Không tìm thấy dữ liệu");
  if (resource === products) {
    const [images] = await pool.query(
      `SELECT id, image_url AS imageUrl, alt_text AS altText, is_primary AS isPrimary
       FROM product_images WHERE product_id = ? ORDER BY is_primary DESC, sort_order, id`, [id],
    );
    return { ...row, images };
  }
  return row;
}

export async function save(resource, data, id) {
  if (resource === categories && id && data.parentId === id) {
    throw new HttpError(400, "Danh mục cha phải khác danh mục hiện tại");
  }
  const entries = Object.entries(data);
  const values = entries.map(([, value]) => value);
  const assignments = entries.map(([key]) => `${resource.fields[key]} = ?`).join(", ");
  if (id === undefined) {
    const [result] = await pool.query(`INSERT INTO ${resource.table} SET ${assignments}`, values);
    return find(resource, result.insertId, true);
  }
  const [result] = await pool.query(`UPDATE ${resource.table} SET ${assignments} WHERE id = ?`, [...values, id]);
  if (!result.affectedRows) throw new HttpError(404, "Không tìm thấy dữ liệu");
  return find(resource, id, true);
}

export async function remove(resource, id) {
  const [result] = await pool.query(`DELETE FROM ${resource.table} WHERE id = ?`, [id]);
  if (!result.affectedRows) throw new HttpError(404, "Không tìm thấy dữ liệu");
}
