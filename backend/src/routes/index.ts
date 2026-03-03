import { Router } from "express";
import authRoutes from "./auth.routes";
import userRoutes from "./user.routes";
import questRoutes from "./quest.routes";
import applicationRoutes from "./application.routes";
import reviewRoutes from "./review.routes";
import chatRoutes from "./chat.routes";
import notificationRoutes from "./notification.routes";
import settingsRoutes from "./settings.routes";
import adminRoutes from "./admin.routes";

const router = Router();

// Mount all routes
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/quests", questRoutes);
router.use("/applications", applicationRoutes);
router.use("/reviews", reviewRoutes);
router.use("/chat", chatRoutes);
router.use("/notifications", notificationRoutes);
router.use("/settings", settingsRoutes);
router.use("/admin", adminRoutes);

export default router;
