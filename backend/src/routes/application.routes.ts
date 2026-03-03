import { Router } from "express";
import { applicationController } from "../controllers/application.controller";
import { authenticate } from "../middleware/auth.middleware";
import { validate } from "../middleware/validation.middleware";
import { idValidation } from "../utils/validators";

const router = Router();

// All routes require authentication
router.use(authenticate);

router.get("/", applicationController.getUserApplications);
router.get(
  "/:id",
  idValidation,
  validate,
  applicationController.getApplicationById,
);
router.delete(
  "/:id",
  idValidation,
  validate,
  applicationController.withdrawApplication,
);

export default router;
