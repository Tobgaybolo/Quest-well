import { Router } from "express";
import { notificationController } from "../controllers/notification.controller";
import { authenticate } from "../middleware/auth.middleware";
import { validate } from "../middleware/validation.middleware";
import { idValidation } from "../utils/validators";

const router = Router();

// All routes require authentication
router.use(authenticate);

router.get("/", notificationController.getUserNotifications);
router.put("/read-all", notificationController.markAllAsRead);
router.put(
  "/:id/read",
  idValidation,
  validate,
  notificationController.markAsRead,
);
router.delete(
  "/:id",
  idValidation,
  validate,
  notificationController.deleteNotification,
);

export default router;
