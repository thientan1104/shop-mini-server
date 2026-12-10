import mysql from "mysql2/promise";

// Pool: giữ sẵn một nhóm kết nối, dùng lại cho nhiều request
export function createDbPool(database) {
  return mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database,
    waitForConnections: true,
    connectionLimit: 10,
  });
}

export default createDbPool(process.env.DB_NAME || "imeoshop");
