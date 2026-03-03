import { Router } from "express";
import { userController } from "../controllers/user.controller";
import { authenticate } from "../middleware/auth.middleware";
import { validate } from "../middleware/validation.middleware";
import { idValidation } from "../utils/validators";

const router = Router();

// All routes require authentication
router.use(authenticate);

router.get("/:id", idValidation, validate, userController.getUserProfile);
router.put("/:id", idValidation, validate, userController.updateUserProfile);
router.get("/:id/stats", idValidation, validate, userController.getUserStats);
router.get("/:id/quests", idValidation, validate, userController.getUserQuests);
router.get(
  "/:id/reviews",
  idValidation,
  validate,
  userController.getUserReviews,
);

export default router;
