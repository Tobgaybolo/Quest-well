import { Router } from "express";
import { settingsController } from "../controllers/settings.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

// All routes require authentication
router.use(authenticate);

router.get("/", settingsController.getUserSettings);
router.put("/", settingsController.updateUserSettings);

export default router;
