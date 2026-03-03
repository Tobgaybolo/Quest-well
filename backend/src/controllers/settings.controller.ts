import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { settingsService } from "../services/settings.service";
import ApiResponse from "../utils/ApiResponse";
import asyncHandler from "../utils/asyncHandler";

export const settingsController = {
  /**
   * Get user settings
   * GET /api/settings
   */
  getUserSettings: asyncHandler(async (req: AuthRequest, res: Response) => {
    const settings = await settingsService.getUserSettings(req.user.id);

    res
      .status(200)
      .json(
        new ApiResponse(200, { settings }, "Settings retrieved successfully"),
      );
  }),

  /**
   * Update user settings
   * PUT /api/settings
   */
  updateUserSettings: asyncHandler(async (req: AuthRequest, res: Response) => {
    const settings = await settingsService.updateUserSettings(
      req.user.id,
      req.body,
    );

    res
      .status(200)
      .json(
        new ApiResponse(200, { settings }, "Settings updated successfully"),
      );
  }),
};
