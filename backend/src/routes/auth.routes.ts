import { Router } from "express";
import { authController } from "../controllers/auth.controller";
import { authenticate } from "../middleware/auth.middleware";
import { validate } from "../middleware/validation.middleware";
import { authLimiter } from "../middleware/rateLimit.middleware";
import { registerValidation, loginValidation } from "../utils/validators";

const router = Router();

// Public routes
router.post(
  "/register",
  authLimiter,
  registerValidation,
  validate,
  authController.register,
);
router.post(
  "/login",
  authLimiter,
  loginValidation,
  validate,
  authController.login,
);

// Protected routes
router.post("/logout", authenticate, authController.logout);
router.get("/me", authenticate, authController.getMe);

export default router;
