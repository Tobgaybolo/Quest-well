import prisma from "../config/database";
import ApiError from "../utils/ApiError";
import { ApplicationStatus } from "@prisma/client";

export const applicationService = {
  /**
   * Get user's applications
   */
  async getUserApplications(userId: string) {
    return await prisma.application.findMany({
      where: { userId },
      include: {
        quest: {
          include: {
            creator: {
              select: {
                id: true,
                name: true,
                profilePicture: true,
              },
            },
          },
        },
      },
      orderBy: { appliedAt: "desc" },
    });
  },

  /**
   * Get application details
   */
  async getApplicationById(applicationId: string, userId: string) {
    const application = await prisma.application.findUnique({
      where: { id: applicationId },
      include: {
        quest: {
          include: {
            creator: true,
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            profilePicture: true,
            rating: true,
            skillLevel: true,
            bio: true,
            questsCompleted: true,
          },
        },
      },
    });

    if (!application) {
      throw new ApiError(404, "Application not found");
    }

    // Check if user is the applicant or quest owner
    if (
      application.userId !== userId &&
      application.quest.creatorId !== userId
    ) {
      throw new ApiError(
        403,
        "You do not have permission to view this application",
      );
    }

    return application;
  },

  /**
   * Withdraw application
   */
  async withdrawApplication(applicationId: string, userId: string) {
    const application = await prisma.application.findUnique({
      where: { id: applicationId },
      include: { quest: true },
    });

    if (!application) {
      throw new ApiError(404, "Application not found");
    }

    if (application.userId !== userId) {
      throw new ApiError(403, "You can only withdraw your own applications");
    }

    if (application.status !== "PENDING") {
      throw new ApiError(400, "Can only withdraw pending applications");
    }

    return await prisma.application.update({
      where: { id: applicationId },
      data: { status: "WITHDRAWN" as ApplicationStatus },
    });
  },
};
