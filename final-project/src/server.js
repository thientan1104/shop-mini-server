import express from "express";
import cors from "cors";
import { z } from "zod";
import pool from "./db.js";
import router from "./routes/shop.routes.js";
import { notFound, errorHandler } from "../../src/middlewares/errorHandler.js";

z.config(z.locales.vi());

const app = express();
app.use(cors());
app.use(express.json());
app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "toy-shop" }));
app.use("/api", router);
app.use(notFound);
app.use(errorHandler);

const port = process.env.TOY_PORT || 4001;
try {
  await pool.query("SELECT 1");
  app.listen(port, "127.0.0.1", () => console.log(`Toy Shop API đang chạy tại http://localhost:${port}`));
} catch (error) {
  console.error("Không kết nối được MySQL:", error.message);
  process.exit(1);
}
