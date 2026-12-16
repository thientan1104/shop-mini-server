import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { validate } from "../middlewares/validate.js";
import { requireAuth } from "../middlewares/auth.js";
import {
  loginSchema,
  registerSchema,
  passwordSchema,
} from "../validators/auth.schema.js";
import * as auth from "../controllers/auth.controller.js";
const r = Router();
const limiter = () =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    message: { message: "Thử quá nhiều lần, vui lòng đợi 15 phút" },
  });
r.post("/register", validate(registerSchema), auth.register);
r.post("/login", limiter(), validate(loginSchema), auth.login);
r.get("/me", requireAuth, (req, res) => res.json(req.user));
r.put(
  "/password",
  requireAuth,
  limiter(),
  validate(passwordSchema),
  auth.password,
);
export default r;
