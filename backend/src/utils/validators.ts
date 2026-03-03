// Use require for express-validator to avoid module resolution issues
const { body, param } = require("express-validator");

export const registerValidation: any[] = [
  body("email").isEmail().withMessage("Please provide a valid email"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters"),
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("role")
    .isIn(["TAKER", "CREATOR"])
    .withMessage("Role must be either TAKER or CREATOR"),
];

export const loginValidation: any[] = [
  body("email").isEmail().withMessage("Please provide a valid email"),
  body("password").notEmpty().withMessage("Password is required"),
];

export const questValidation: any[] = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("category")
    .isIn([
      "DESIGN",
      "WRITING",
      "DEVELOPMENT",
      "DATA_ENTRY",
      "MARKETING",
      "TRANSLATION",
      "OTHER",
    ])
    .withMessage("Invalid category"),
  body("difficulty")
    .isIn(["BEGINNER", "INTERMEDIATE", "ADVANCED"])
    .withMessage("Invalid difficulty"),
  body("payment")
    .isFloat({ min: 0.01 })
    .withMessage("Payment must be a positive number"),
  body("deadline").isISO8601().withMessage("Invalid deadline format"),
  body("requirements")
    .isArray({ min: 1 })
    .withMessage("At least one requirement is needed"),
];

export const reviewValidation: any[] = [
  body("questId").notEmpty().withMessage("Quest ID is required"),
  body("revieweeId").notEmpty().withMessage("Reviewee ID is required"),
  body("rating")
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be between 1 and 5"),
  body("comment").optional().trim(),
];

export const idValidation = [
  param("id").isUUID().withMessage("Invalid ID format"),
];
