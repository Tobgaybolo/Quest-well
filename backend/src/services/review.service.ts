import prisma from "../config/database";
import ApiError from "../utils/ApiError";

interface CreateReviewData {
  questId: string;
  reviewerId: string;
  revieweeId: string;
  rating: number;
  comment?: string;
}

export const reviewService = {
  /**
   * Create review
   */
  async createReview(data: CreateReviewData) {
    // Validate rating
    if (data.rating < 1 || data.rating > 5) {
      throw new ApiError(400, "Rating must be between 1 and 5");
    }

    // Check if quest exists and is completed
    const quest = await prisma.quest.findUnique({
      where: { id: data.questId },
    });

    if (!quest) {
      throw new ApiError(404, "Quest not found");
    }

    if (quest.status !== "COMPLETED") {
      throw new ApiError(400, "Can only review completed quests");
    }

    // Check if review already exists
    const existingReview = await prisma.review.findFirst({
      where: {
        questId: data.questId,
        reviewerId: data.reviewerId,
        revieweeId: data.revieweeId,
      },
    });

    if (existingReview) {
      throw new ApiError(
        400,
        "You have already reviewed this user for this quest",
      );
    }

    // Create review and update user rating
    const review = await prisma.$transaction(async (tx) => {
      const newReview = await tx.review.create({
        data: {
          questId: data.questId,
          reviewerId: data.reviewerId,
          revieweeId: data.revieweeId,
          rating: data.rating,
          comment: data.comment,
        },
      });

      // Calculate new average rating for reviewee
      const allReviews = await tx.review.findMany({
        where: { revieweeId: data.revieweeId },
        select: { rating: true },
      });

      const avgRating =
        allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

      // Update user rating
      await tx.user.update({
        where: { id: data.revieweeId },
        data: { rating: avgRating },
      });

      return newReview;
    });

    return review;
  },

  /**
   * Get reviews for user
   */
  async getUserReviews(userId: string) {
    return await prisma.review.findMany({
      where: { revieweeId: userId },
      include: {
        reviewer: {
          select: {
            id: true,
            name: true,
            profilePicture: true,
          },
        },
        quest: {
          select: {
            id: true,
            title: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  },

  /**
   * Get reviews for quest
   */
  async getQuestReviews(questId: string) {
    return await prisma.review.findMany({
      where: { questId },
      include: {
        reviewer: {
          select: {
            id: true,
            name: true,
            profilePicture: true,
          },
        },
        reviewee: {
          select: {
            id: true,
            name: true,
            profilePicture: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  },
};
