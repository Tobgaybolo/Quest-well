import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { userService } from "../services/user.service";
import ApiResponse from "../utils/ApiResponse";
import asyncHandler from "../utils/asyncHandler";
import ApiError from "../utils/ApiError";

export const userController = {
  /**
   * Get user profile
   * GET /api/users/:id
   */
  getUserProfile: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const user = await userService.getUserById(id);

    res
      .status(200)
      .json(
        new ApiResponse(200, { user }, "User profile retrieved successfully"),
      );
  }),

  /**
   * Update user profile
   * PUT /api/users/:id
   */
  updateUserProfile: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    // Check if user is updating their own profile
    if (req.user.id !== id) {
      throw new ApiError(403, "You can only update your own profile");
    }

    const user = await userService.updateUserProfile(id, req.body);

    res
      .status(200)
      .json(new ApiResponse(200, { user }, "Profile updated successfully"));
  }),

  /**
   * Get user statistics
   * GET /api/users/:id/stats
   */
  getUserStats: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const stats = await userService.getUserStats(id);

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { stats },
          "User statistics retrieved successfully",
        ),
      );
  }),

  /**
   * Get user quests
   * GET /api/users/:id/quests
   */
  getUserQuests: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const user = await userService.getUserById(id);
    const quests = await userService.getUserQuests(id, user.role);

    res
      .status(200)
      .json(
        new ApiResponse(200, { quests }, "User quests retrieved successfully"),
      );
  }),

  /**
   * Get user reviews
   * GET /api/users/:id/reviews
   */
  getUserReviews: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const reviews = await userService.getUserReviews(id);

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { reviews },
          "User reviews retrieved successfully",
        ),
      );
  }),
};
