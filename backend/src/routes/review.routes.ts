import { Router } from "express";
import { reviewController } from "../controllers/review.controller";
import { authenticate } from "../middleware/auth.middleware";
import { validate } from "../middleware/validation.middleware";
import { reviewValidation } from "../utils/validators";

const router = Router();

// Public route
router.get("/user/:userId", reviewController.getUserReviews);
router.get("/quest/:questId", reviewController.getQuestReviews);

// Protected route
router.post(
  "/",
  authenticate,
  reviewValidation,
  validate,
  reviewController.createReview,
);

export default router;
