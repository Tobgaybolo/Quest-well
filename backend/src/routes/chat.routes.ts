import { Router } from "express";
import { chatController } from "../controllers/chat.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

// All routes require authentication
router.use(authenticate);

router.get("/", chatController.getChatHistory);
router.post("/message", chatController.sendMessage);
router.delete("/", chatController.clearChatHistory);

export default router;
