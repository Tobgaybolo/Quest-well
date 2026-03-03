import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import prisma from "../config/database";
import { jwtConfig } from "../config/jwt";
import ApiError from "../utils/ApiError";
import asyncHandler from "../utils/asyncHandler";

export interface AuthRequest extends Request {
  user?: any;
}

export const authenticate = asyncHandler(
  async (req: AuthRequest, _res: Response, next: NextFunction) => {
    // Get token from header
    const token = req.headers.authorization?.replace("Bearer ", "");

    if (!token) {
      throw new ApiError(401, "No token provided. Please login.");
    }

    try {
      // Verify token
      const decoded: any = jwt.verify(token, jwtConfig.secret);

      // Get user from database
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          isActive: true,
          isBanned: true,
        },
      });

      if (!user) {
        throw new ApiError(401, "User not found");
      }

      if (user.isBanned) {
        throw new ApiError(403, "Your account has been banned");
      }

      if (!user.isActive) {
        throw new ApiError(403, "Your account is inactive");
      }

      // Attach user to request
      req.user = user;
      next();
    } catch (error: any) {
      if (error.name === "JsonWebTokenError") {
        throw new ApiError(401, "Invalid token");
      }
      if (error.name === "TokenExpiredError") {
        throw new ApiError(401, "Token expired");
      }
      throw error;
    }
  },
);
