import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { authService } from "../services/auth.service";
import ApiError from "../utils/ApiError";
import ApiResponse from "../utils/ApiResponse";
import asyncHandler from "../utils/asyncHandler";

export const authController = {
  /**
   * Register new user
   * POST /api/auth/register
   */
  register: asyncHandler(async (req: AuthRequest, res: Response) => {
    const {
      email,
      password,
      name,
      role,
      skillLevel,
      organizationType,
      age,
      occupation,
    } = req.body;

    // Create user
    const user = await authService.createUser({
      email,
      password,
      name,
      role,
      skillLevel,
      organizationType,
      age,
      occupation,
    });

    // Generate token
    const token = authService.generateToken(user.id, user.email, user.role);

    res
      .status(201)
      .json(
        new ApiResponse(201, { user, token }, "User registered successfully"),
      );
  }),

  /**
   * Login user
   * POST /api/auth/login
   */
  login: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { email, password } = req.body;

    // Find user
    const user = await authService.findUserByEmail(email);

    if (!user) {
      throw new ApiError(401, "Invalid email or password");
    }

    // Check if user is banned or inactive
    if (user.isBanned) {
      throw new ApiError(403, "Your account has been banned");
    }

    if (!user.isActive) {
      throw new ApiError(403, "Your account is inactive");
    }

    // Verify password
    const isPasswordValid = await authService.comparePassword(
      password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new ApiError(401, "Invalid email or password");
    }

    // Update last login
    await authService.updateLastLogin(user.id);

    // Generate token
    const token = authService.generateToken(user.id, user.email, user.role);

    // Get user without password
    const userWithoutPassword = await authService.getUserById(user.id);

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { user: userWithoutPassword, token },
          "Login successful",
        ),
      );
  }),

  /**
   * Logout user
   * POST /api/auth/logout
   */
  logout: asyncHandler(async (_req: AuthRequest, res: Response) => {
    res.status(200).json(new ApiResponse(200, null, "Logged out successfully"));
  }),

  /**
   * Get current user
   * GET /api/auth/me
   */
  getMe: asyncHandler(async (req: AuthRequest, res: Response) => {
    const user = await authService.getUserById(req.user.id);

    res
      .status(200)
      .json(new ApiResponse(200, { user }, "User retrieved successfully"));
  }),
};
