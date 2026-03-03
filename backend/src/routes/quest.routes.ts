import { Router } from "express";
import { questController } from "../controllers/quest.controller";
import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";
import { validate } from "../middleware/validation.middleware";
import { questValidation, idValidation } from "../utils/validators";

const router = Router();

// Public routes
router.get("/", questController.getAllQuests);
router.get("/:id", idValidation, validate, questController.getQuestById);

// Protected routes
router.post(
  "/",
  authenticate,
  authorize("CREATOR"),
  questValidation,
  validate,
  questController.createQuest,
);
router.put(
  "/:id",
  authenticate,
  idValidation,
  validate,
  questController.updateQuest,
);
router.delete(
  "/:id",
  authenticate,
  idValidation,
  validate,
  questController.deleteQuest,
);
router.post(
  "/:id/apply",
  authenticate,
  authorize("TAKER"),
  idValidation,
  validate,
  questController.applyToQuest,
);
router.get(
  "/:id/applications",
  authenticate,
  idValidation,
  validate,
  questController.getQuestApplications,
);
router.put(
  "/applications/:id",
  authenticate,
  idValidation,
  validate,
  questController.updateApplicationStatus,
);
router.post(
  "/:id/mark-complete",
  authenticate,
  authorize("TAKER"),
  idValidation,
  validate,
  questController.markComplete,
);
router.post(
  "/:id/approve-completion",
  authenticate,
  authorize("CREATOR"),
  idValidation,
  validate,
  questController.approveCompletion,
);

export default router;
