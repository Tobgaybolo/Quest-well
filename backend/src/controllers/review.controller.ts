import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { reviewService } from "../services/review.service";
import ApiResponse from "../utils/ApiResponse";
import asyncHandler from "../utils/asyncHandler";

export const reviewController = {
  /**
   * Create review
   * POST /api/reviews
   */
  createReview: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { questId, revieweeId, rating, comment } = req.body;

    const review = await reviewService.createReview({
      questId,
      reviewerId: req.user.id,
      revieweeId,
      rating,
      comment,
    });

    res
      .status(201)
      .json(new ApiResponse(201, { review }, "Review created successfully"));
  }),

  /**
   * Get user reviews
   * GET /api/reviews/user/:userId
   */
  getUserReviews: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { userId } = req.params;

    const reviews = await reviewService.getUserReviews(userId);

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

  /**
   * Get quest reviews
   * GET /api/reviews/quest/:questId
   */
  getQuestReviews: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { questId } = req.params;

    const reviews = await reviewService.getQuestReviews(questId);

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { reviews },
          "Quest reviews retrieved successfully",
        ),
      );
  }),
};
