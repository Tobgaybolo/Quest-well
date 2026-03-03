import prisma from "../config/database";
import ApiError from "../utils/ApiError";

export const userService = {
  /**
   * Get user by ID
   */
  async getUserById(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        skillLevel: true,
        organizationType: true,
        profilePicture: true,
        bio: true,
        occupation: true,
        age: true,
        isVerified: true,
        rating: true,
        totalEarnings: true,
        totalSpent: true,
        questsCompleted: true,
        questsPosted: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return user;
  },

  /**
   * Update user profile
   */
  async updateUserProfile(userId: string, data: any) {
    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.bio && { bio: data.bio }),
        ...(data.occupation && { occupation: data.occupation }),
        ...(data.age && { age: data.age }),
        ...(data.profilePicture && { profilePicture: data.profilePicture }),
        ...(data.skillLevel && { skillLevel: data.skillLevel }),
        ...(data.organizationType && {
          organizationType: data.organizationType,
        }),
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        skillLevel: true,
        organizationType: true,
        profilePicture: true,
        bio: true,
        occupation: true,
        age: true,
        isVerified: true,
        rating: true,
        totalEarnings: true,
        totalSpent: true,
        questsCompleted: true,
        questsPosted: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return user;
  },

  /**
   * Get user statistics
   */
  async getUserStats(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        role: true,
        rating: true,
        totalEarnings: true,
        totalSpent: true,
        questsCompleted: true,
        questsPosted: true,
        _count: {
          select: {
            reviewsReceived: true,
            questsCreated: true,
            applications: true,
          },
        },
      },
    });

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return {
      rating: user.rating,
      totalEarnings: user.totalEarnings,
      totalSpent: user.totalSpent,
      questsCompleted: user.questsCompleted,
      questsPosted: user.questsPosted,
      totalReviews: user._count.reviewsReceived,
      totalQuestsCreated: user._count.questsCreated,
      totalApplications: user._count.applications,
    };
  },

  /**
   * Get user quests
   */
  async getUserQuests(userId: string, role: string) {
    if (role === "CREATOR") {
      return await prisma.quest.findMany({
        where: {
          creatorId: userId,
          deletedAt: null,
        },
        orderBy: { createdAt: "desc" },
        include: {
          _count: {
            select: { applications: true },
          },
        },
      });
    } else {
      // For TAKER, get applications
      const applications = await prisma.application.findMany({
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

      return applications.map((app) => ({
        ...app.quest,
        applicationStatus: app.status,
        appliedAt: app.appliedAt,
      }));
    }
  },

  /**
   * Get user reviews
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
};
