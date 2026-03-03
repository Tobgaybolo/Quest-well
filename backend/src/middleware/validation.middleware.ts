import { Request, Response, NextFunction } from "express";
import ApiError from "../utils/ApiError";

// Use require for express-validator to avoid module resolution issues
const { validationResult } = require("express-validator");

export const validate = (req: Request, _res: Response, next: NextFunction) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const errorMessages = errors
      .array()
      .map((err: any) => err.msg)
      .join(", ");
    throw new ApiError(400, errorMessages);
  }

  next();
};
