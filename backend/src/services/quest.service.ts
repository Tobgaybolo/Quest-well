import prisma from "../config/database";
import ApiError from "../utils/ApiError";
import { getPagination, getTotalPages, isFutureDate } from "../utils/helpers";
import {
  Quest,
  QuestStatus,
  Application,
  ApplicationStatus,
  Prisma,
} from "@prisma/client";
import { notificationService } from "./notification.service";

interface QuestFilters {
  category?: string;
  difficulty?: string;
  search?: string;
  status?: QuestStatus;
  page?: number;
  limit?: number;
  sortBy?: string;
}

interface CreateQuestData {
  title: string;
  description: string;
  category: any;
  difficulty: any;
  payment: number;
  deadline: string | Date; // Accept both string (from req.body) and Date
  requirements: string[];
  skillsNeeded?: string[];
  positionsAvailable?: number;
}

export const questService = {
  /**
   * Get quests with filters and pagination
   */
  async getQuests(filters: QuestFilters) {
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const { skip, take } = getPagination(page, limit);

    // Build where clause
    const where: any = {
      deletedAt: null,
      isRemoved: false,
    };

    if (filters.status) {
      where.status = filters.status;
    } else {
      // Default to showing only ACTIVE quests
      where.status = "ACTIVE";
    }

    if (filters.category) {
      where.category = filters.category;
    }

    if (filters.difficulty) {
      where.difficulty = filters.difficulty;
    }

    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: "insensitive" } },
        { description: { contains: filters.search, mode: "insensitive" } },
      ];
    }

    // Build orderBy
    let orderBy: any = { createdAt: "desc" };
    if (filters.sortBy === "payment") {
      orderBy = { payment: "desc" };
    } else if (filters.sortBy === "deadline") {
      orderBy = { deadline: "asc" };
    }

    // Execute queries
    const [quests, total] = await Promise.all([
      prisma.quest.findMany({
        where,
        skip,
        take,
        orderBy,
        include: {
          creator: {
            select: {
              id: true,
              name: true,
              email: true,
              profilePicture: true,
              rating: true,
              organizationType: true,
            },
          },
          _count: {
            select: {
              applications: true,
            },
          },
        },
      }),
      prisma.quest.count({ where }),
    ]);

    return {
      quests,
      total,
      page,
      totalPages: getTotalPages(total, limit),
    };
  },

  /**
   * Get quest by ID with all details
   */
  async getQuestById(questId: string) {
    const quest = await prisma.quest.findUnique({
      where: { id: questId },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
            profilePicture: true,
            rating: true,
            organizationType: true,
            questsPosted: true,
          },
        },
        applications: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                profilePicture: true,
                rating: true,
              },
            },
          },
        },
        _count: {
          select: {
            applications: true,
            reviews: true,
          },
        },
        reviews: {
          include: {
            reviewer: {
              select: {
                id: true,
                name: true,
                profilePicture: true,
              },
            },
          },
          orderBy: {
            createdAt: "desc",
          },
          take: 5,
        },
      },
    });

    if (!quest) {
      throw new ApiError(404, "Quest not found");
    }

    if (quest.deletedAt || quest.isRemoved) {
      throw new ApiError(404, "Quest not found");
    }

    // Increment view count
    await prisma.quest.update({
      where: { id: questId },
      data: { viewCount: { increment: 1 } },
    });

    return quest;
  },

  /**
   * Create new quest
   */
  async createQuest(userId: string, data: CreateQuestData): Promise<Quest> {
    // Convert deadline to Date for validation
    const deadlineDate =
      typeof data.deadline === "string"
        ? new Date(data.deadline)
        : data.deadline;

    // Validate deadline is in the future
    if (!isFutureDate(deadlineDate)) {
      throw new ApiError(400, "Deadline must be in the future");
    }

    // Debug logging - TODO: Remove after testing
    console.log("=== QUEST CREATE DEBUG ===");
    console.log("Quest data:", JSON.stringify(data, null, 2));
    console.log("userId:", userId);
    console.log("deadline type:", typeof data.deadline);
    console.log("payment type:", typeof data.payment);

    // Create quest and update user's questsPosted count
    const quest = await prisma.$transaction(async (tx) => {
      // Explicit type conversions for Prisma
      const paymentDecimal = new Prisma.Decimal(data.payment);
      const positionsAvailableNum = Number(data.positionsAvailable || 1);

      console.log("Converted deadline:", deadlineDate);
      console.log("Converted payment:", paymentDecimal);
      console.log("Converted positionsAvailable:", positionsAvailableNum);

      const newQuest = await tx.quest.create({
        data: {
          creatorId: userId,
          title: data.title,
          description: data.description,
          category: data.category,
          difficulty: data.difficulty,
          payment: paymentDecimal,
          deadline: deadlineDate,
          requirements: data.requirements,
          skillsNeeded: data.skillsNeeded || [],
          positionsAvailable: positionsAvailableNum,
        },
      });

      // Increment questsPosted count
      await tx.user.update({
        where: { id: userId },
        data: { questsPosted: { increment: 1 } },
      });

      return newQuest;
    });

    return quest;
  },

  /**
   * Update quest
   */
  async updateQuest(
    questId: string,
    userId: string,
    data: Partial<CreateQuestData>,
  ): Promise<Quest> {
    // Check ownership
    const quest = await prisma.quest.findUnique({
      where: { id: questId },
    });

    if (!quest) {
      throw new ApiError(404, "Quest not found");
    }

    if (quest.creatorId !== userId) {
      throw new ApiError(
        403,
        "You do not have permission to update this quest",
      );
    }

    if (quest.status !== "ACTIVE") {
      throw new ApiError(400, "Cannot update quest that is not active");
    }

    // Validate deadline if provided
    if (data.deadline) {
      const deadlineDate =
        typeof data.deadline === "string"
          ? new Date(data.deadline)
          : data.deadline;

      if (!isFutureDate(deadlineDate)) {
        throw new ApiError(400, "Deadline must be in the future");
      }
    }

    const updatedQuest = await prisma.quest.update({
      where: { id: questId },
      data: {
        ...(data.title && { title: data.title }),
        ...(data.description && { description: data.description }),
        ...(data.category && { category: data.category }),
        ...(data.difficulty && { difficulty: data.difficulty }),
        ...(data.payment && { payment: data.payment }),
        ...(data.deadline && { deadline: new Date(data.deadline) }),
        ...(data.requirements && { requirements: data.requirements }),
        ...(data.skillsNeeded && { skillsNeeded: data.skillsNeeded }),
        ...(data.positionsAvailable && {
          positionsAvailable: data.positionsAvailable,
        }),
      },
    });

    return updatedQuest;
  },

  /**
   * Delete quest (soft delete)
   */
  async deleteQuest(questId: string, userId: string): Promise<void> {
    // Check ownership
    const quest = await prisma.quest.findUnique({
      where: { id: questId },
    });

    if (!quest) {
      throw new ApiError(404, "Quest not found");
    }

    if (quest.creatorId !== userId) {
      throw new ApiError(
        403,
        "You do not have permission to delete this quest",
      );
    }

    // Soft delete
    await prisma.quest.update({
      where: { id: questId },
      data: { deletedAt: new Date() },
    });
  },

  /**
   * Apply to quest
   */
  async applyToQuest(
    questId: string,
    userId: string,
    data: { coverLetter?: string; proposedTimeline?: string },
  ): Promise<Application> {
    // Get quest
    const quest = await prisma.quest.findUnique({
      where: { id: questId },
    });

    if (!quest) {
      throw new ApiError(404, "Quest not found");
    }

    // Validate quest status
    if (quest.status !== "ACTIVE") {
      throw new ApiError(400, "This quest is not accepting applications");
    }

    // Check if user is trying to apply to own quest
    if (quest.creatorId === userId) {
      throw new ApiError(400, "You cannot apply to your own quest");
    }

    // Check if already applied
    const existingApplication = await prisma.application.findUnique({
      where: {
        questId_userId: {
          questId,
          userId,
        },
      },
    });

    if (existingApplication) {
      throw new ApiError(400, "You have already applied to this quest");
    }

    // Create application and notification
    const application = await prisma.$transaction(async (tx) => {
      const newApplication = await tx.application.create({
        data: {
          questId,
          userId,
          coverLetter: data.coverLetter,
          proposedTimeline: data.proposedTimeline,
        },
      });

      // Create notification for quest creator
      await notificationService.createNotification({
        userId: quest.creatorId,
        title: "New Application Received",
        message: `You have received a new application for "${quest.title}"`,
        type: "APPLICATION_STATUS",
        link: `/quests/${questId}`,
      });

      return newApplication;
    });

    return application;
  },

  /**
   * Get quest applications (owner only)
   */
  async getQuestApplications(questId: string, userId: string) {
    // Check ownership
    const quest = await prisma.quest.findUnique({
      where: { id: questId },
    });

    if (!quest) {
      throw new ApiError(404, "Quest not found");
    }

    if (quest.creatorId !== userId) {
      throw new ApiError(
        403,
        "You do not have permission to view applications for this quest",
      );
    }

    const applications = await prisma.application.findMany({
      where: { questId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            profilePicture: true,
            rating: true,
            skillLevel: true,
            questsCompleted: true,
            bio: true,
          },
        },
      },
      orderBy: {
        appliedAt: "desc",
      },
    });

    return applications;
  },

  /**
   * Update application status
   */
  async updateApplicationStatus(
    applicationId: string,
    userId: string,
    status: ApplicationStatus,
  ): Promise<Application> {
    const application = await prisma.application.findUnique({
      where: { id: applicationId },
      include: {
        quest: true,
        user: true,
      },
    });

    if (!application) {
      throw new ApiError(404, "Application not found");
    }

    // Check if user is the quest owner
    if (application.quest.creatorId !== userId) {
      throw new ApiError(
        403,
        "You do not have permission to update this application",
      );
    }

    // Update application and create notification
    const updatedApplication = await prisma.$transaction(async (tx) => {
      const updated = await tx.application.update({
        where: { id: applicationId },
        data: {
          status,
          respondedAt: new Date(),
          ...(status === "ACCEPTED" && { completedAt: new Date() }),
        },
      });

      // Create notification for applicant
      const notificationMessage =
        status === "ACCEPTED"
          ? `Your application for "${application.quest.title}" has been accepted!`
          : `Your application for "${application.quest.title}" has been ${status.toLowerCase()}`;

      await notificationService.createNotification({
        userId: application.userId,
        title: "Application Status Updated",
        message: notificationMessage,
        type: "APPLICATION_STATUS",
        link: `/quests/${application.questId}`,
      });

      // If accepted, update quest status and positions
      if (status === "ACCEPTED") {
        await tx.quest.update({
          where: { id: application.questId },
          data: {
            positionsFilled: { increment: 1 },
            status: "IN_PROGRESS",
          },
        });
      }

      return updated;
    });

    return updatedApplication;
  },

  /**
   * Mark quest as complete (for Taker to mark work done)
   */
  async markQuestComplete(questId: string, userId: string): Promise<Quest> {
    const quest = await prisma.quest.findUnique({
      where: { id: questId },
      include: {
        applications: {
          where: { status: "ACCEPTED" },
          include: { user: true },
        },
      },
    });

    if (!quest) {
      throw new ApiError(404, "Quest not found");
    }

    if (quest.status !== "IN_PROGRESS") {
      throw new ApiError(400, "Quest must be in progress to mark as complete");
    }

    // Check if user is an accepted applicant
    const userApplication = quest.applications.find(
      (app) => app.userId === userId,
    );
    if (!userApplication) {
      throw new ApiError(403, "You are not assigned to this quest");
    }

    // Update quest to PENDING_REVIEW status (waiting for creator approval)
    const updatedQuest = await prisma.quest.update({
      where: { id: questId },
      data: {
        status: "IN_PROGRESS", // Keep as IN_PROGRESS but mark application as completed
      },
    });

    // Mark the application as completed (waiting approval)
    await prisma.application.update({
      where: { id: userApplication.id },
      data: { completedAt: new Date() },
    });

    // Notify creator
    await notificationService.createNotification({
      userId: quest.creatorId,
      title: "Work Completed",
      message: `${userApplication.user.name} has marked "${quest.title}" as complete. Please review and approve.`,
      type: "APPLICATION_STATUS",
      link: `/quests/${questId}`,
    });

    return updatedQuest;
  },

  /**
   * Approve quest completion (for Creator to approve and finalize)
   */
  async approveQuestCompletion(
    questId: string,
    userId: string,
  ): Promise<Quest> {
    const quest = await prisma.quest.findUnique({
      where: { id: questId },
      include: {
        applications: {
          where: { status: "ACCEPTED" },
          include: { user: true },
        },
      },
    });

    if (!quest) {
      throw new ApiError(404, "Quest not found");
    }

    // Check if user is the quest creator
    if (quest.creatorId !== userId) {
      throw new ApiError(403, "Only the quest creator can approve completion");
    }

    if (quest.status !== "IN_PROGRESS") {
      throw new ApiError(
        400,
        "Quest must be in progress to approve completion",
      );
    }

    // Update quest to COMPLETED
    const updatedQuest = await prisma.quest.update({
      where: { id: questId },
      data: {
        status: "COMPLETED",
      },
    });

    // Notify all accepted applicants
    for (const application of quest.applications) {
      await notificationService.createNotification({
        userId: application.userId,
        title: "Quest Completed",
        message: `"${quest.title}" has been marked as completed. You can now leave a review!`,
        type: "APPLICATION_STATUS",
        link: `/quests/${questId}`,
      });
    }

    return updatedQuest;
  },
};
