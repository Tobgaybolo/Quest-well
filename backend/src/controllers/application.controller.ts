import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { applicationService } from "../services/application.service";
import ApiResponse from "../utils/ApiResponse";
import asyncHandler from "../utils/asyncHandler";

export const applicationController = {
  /**
   * Get user's applications
   * GET /api/applications
   */
  getUserApplications: asyncHandler(async (req: AuthRequest, res: Response) => {
    const applications = await applicationService.getUserApplications(
      req.user.id,
    );

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { applications },
          "Applications retrieved successfully",
        ),
      );
  }),

  /**
   * Get application details
   * GET /api/applications/:id
   */
  getApplicationById: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const application = await applicationService.getApplicationById(
      id,
      req.user.id,
    );

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { application },
          "Application retrieved successfully",
        ),
      );
  }),

  /**
   * Withdraw application
   * DELETE /api/applications/:id
   */
  withdrawApplication: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const application = await applicationService.withdrawApplication(
      id,
      req.user.id,
    );

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { application },
          "Application withdrawn successfully",
        ),
      );
  }),
};
