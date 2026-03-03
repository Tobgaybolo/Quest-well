import { Router } from "express";
import { adminController } from "../controllers/admin.controller";
import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";
import { validate } from "../middleware/validation.middleware";
import { idValidation } from "../utils/validators";

const router = Router();

// All routes require authentication and ADMIN role
router.use(authenticate);
router.use(authorize("ADMIN"));

// Dashboard
router.get("/dashboard", adminController.getDashboardStats);
router.get("/analytics", adminController.getAnalytics);

// User management
router.get("/users", adminController.getAllUsers);
router.get(
  "/users/:id",
  idValidation,
  validate,
  adminController.getUserDetails,
);
router.put(
  "/users/:id/suspend",
  idValidation,
  validate,
  adminController.suspendUser,
);
router.put("/users/:id/ban", idValidation, validate, adminController.banUser);
router.put(
  "/users/:id/activate",
  idValidation,
  validate,
  adminController.activateUser,
);

// Quest management
router.get("/quests", adminController.getAllQuests);
router.delete(
  "/quests/:id",
  idValidation,
  validate,
  adminController.removeQuest,
);

// Report management
router.get("/reports", adminController.getAllReports);
router.put(
  "/reports/:id",
  idValidation,
  validate,
  adminController.resolveReport,
);

// Transaction management
router.get("/transactions", adminController.getAllTransactions);

export default router;
