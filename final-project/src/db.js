import { createDbPool } from "../../src/config/db.js";

const pool = createDbPool(process.env.TOY_DB_NAME || "toy_shop");
export default pool;

export async function transaction(callback) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const result = await callback(conn);
    await conn.commit();
    return result;
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
}
