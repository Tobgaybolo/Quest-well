import prisma from "../config/database";
import ApiError from "../utils/ApiError";
import { getPagination, getTotalPages } from "../utils/helpers";

export const adminService = {
  /**
   * Get dashboard statistics
   */
  async getDashboardStats() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
      totalUsers,
      activeUsers,
      totalQuests,
      activeQuests,
      totalTransactions,
      pendingReports,
      newUsersToday,
      newQuestsToday,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { isActive: true, isBanned: false } }),
      prisma.quest.count({ where: { deletedAt: null } }),
      prisma.quest.count({ where: { status: "ACTIVE" } }),
      prisma.transaction.count(),
      prisma.report.count({ where: { status: "PENDING" } }),
      prisma.user.count({ where: { createdAt: { gte: today } } }),
      prisma.quest.count({ where: { createdAt: { gte: today } } }),
    ]);

    // Calculate platform revenue (sum of successful transactions)
    const transactions = await prisma.transaction.aggregate({
      where: { status: "SUCCESS" },
      _sum: { amount: true },
    });

    return {
      totalUsers,
      activeUsers,
      totalQuests,
      activeQuests,
      totalTransactions,
      platformRevenue: transactions._sum.amount || 0,
      pendingReports,
      newUsersToday,
      newQuestsToday,
    };
  },

  /**
   * Get all users with filters
   */
  async getAllUsers(filters: any) {
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const { skip, take } = getPagination(page, limit);

    const where: any = {};

    if (filters.role) {
      where.role = filters.role;
    }

    if (filters.status === "active") {
      where.isActive = true;
      where.isBanned = false;
    } else if (filters.status === "banned") {
      where.isBanned = true;
    } else if (filters.status === "inactive") {
      where.isActive = false;
    }

    if (filters.search) {
      where.OR = [
        { name: { contains: filters.search, mode: "insensitive" } },
        { email: { contains: filters.search, mode: "insensitive" } },
      ];
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take,
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          isActive: true,
          isBanned: true,
          rating: true,
          questsCompleted: true,
          questsPosted: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.user.count({ where }),
    ]);

    return {
      users,
      total,
      page,
      totalPages: getTotalPages(total, limit),
    };
  },

  /**
   * Get user details for admin
   */
  async getUserDetails(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        _count: {
          select: {
            questsCreated: true,
            applications: true,
            reviewsReceived: true,
            reportsFiled: true,
            reportsReceived: true,
          },
        },
      },
    });

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    return user;
  },

  /**
   * Suspend user
   */
  async suspendUser(userId: string, adminId: string, reason: string) {
    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: userId },
        data: { isActive: false },
      });

      await tx.adminLog.create({
        data: {
          adminId,
          action: "SUSPENDED_USER",
          targetType: "USER",
          targetId: userId,
          details: { reason },
        },
      });
    });

    return { message: "User suspended successfully" };
  },

  /**
   * Ban user
   */
  async banUser(userId: string, adminId: string, reason: string) {
    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: userId },
        data: {
          isBanned: true,
          isActive: false,
        },
      });

      await tx.adminLog.create({
        data: {
          adminId,
          action: "BANNED_USER",
          targetType: "USER",
          targetId: userId,
          details: { reason },
        },
      });
    });

    return { message: "User banned successfully" };
  },

  /**
   * Activate user
   */
  async activateUser(userId: string, adminId: string) {
    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: userId },
        data: {
          isActive: true,
          isBanned: false,
        },
      });

      await tx.adminLog.create({
        data: {
          adminId,
          action: "ACTIVATED_USER",
          targetType: "USER",
          targetId: userId,
        },
      });
    });

    return { message: "User activated successfully" };
  },

  /**
   * Get all quests for moderation
   */
  async getAllQuests(filters: any) {
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const { skip, take } = getPagination(page, limit);

    const where: any = { deletedAt: null };

    if (filters.status) {
      where.status = filters.status;
    }

    if (filters.flagged === "true") {
      where.status = "FLAGGED";
    }

    const [quests, total] = await Promise.all([
      prisma.quest.findMany({
        where,
        skip,
        take,
        include: {
          creator: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          _count: {
            select: { applications: true, reports: true },
          },
        },
        orderBy: { createdAt: "desc" },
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
   * Remove quest (admin action)
   */
  async removeQuest(questId: string, adminId: string, reason: string) {
    await prisma.$transaction(async (tx) => {
      await tx.quest.update({
        where: { id: questId },
        data: {
          isRemoved: true,
          removalReason: reason,
        },
      });

      await tx.adminLog.create({
        data: {
          adminId,
          action: "REMOVED_QUEST",
          targetType: "QUEST",
          targetId: questId,
          details: { reason },
        },
      });
    });

    return { message: "Quest removed successfully" };
  },

  /**
   * Get all reports
   */
  async getAllReports(filters: any) {
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const { skip, take } = getPagination(page, limit);

    const where: any = {};

    if (filters.type) {
      where.reportType = filters.type;
    }

    if (filters.status) {
      where.status = filters.status;
    }

    if (filters.priority) {
      where.priority = filters.priority;
    }

    const [reports, total] = await Promise.all([
      prisma.report.findMany({
        where,
        skip,
        take,
        include: {
          reporter: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          reportedUser: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          reportedQuest: {
            select: {
              id: true,
              title: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.report.count({ where }),
    ]);

    return {
      reports,
      total,
      page,
      totalPages: getTotalPages(total, limit),
    };
  },

  /**
   * Resolve report
   */
  async resolveReport(reportId: string, adminId: string, data: any) {
    await prisma.$transaction(async (tx) => {
      await tx.report.update({
        where: { id: reportId },
        data: {
          status: "RESOLVED",
          adminNotes: data.adminNotes,
          resolvedBy: adminId,
          resolvedAt: new Date(),
        },
      });

      await tx.adminLog.create({
        data: {
          adminId,
          action: "RESOLVED_REPORT",
          targetType: "REPORT",
          targetId: reportId,
          details: {
            resolution: data.resolution,
            adminNotes: data.adminNotes,
          },
        },
      });
    });

    return { message: "Report resolved successfully" };
  },

  /**
   * Get analytics
   */
  async getAnalytics(period: string = "month") {
    // Calculate date range
    const now = new Date();
    const startDate = new Date();

    switch (period) {
      case "day":
        startDate.setDate(now.getDate() - 1);
        break;
      case "week":
        startDate.setDate(now.getDate() - 7);
        break;
      case "month":
        startDate.setMonth(now.getMonth() - 1);
        break;
      case "year":
        startDate.setFullYear(now.getFullYear() - 1);
        break;
    }

    const [userGrowth, questActivity, transactions, categoryDistribution] =
      await Promise.all([
        // User growth
        prisma.user.groupBy({
          by: ["createdAt"],
          _count: true,
          where: {
            createdAt: { gte: startDate },
          },
        }),

        // Quest activity
        prisma.quest.groupBy({
          by: ["status"],
          _count: true,
        }),

        // Transactions
        prisma.transaction.groupBy({
          by: ["status"],
          _sum: { amount: true },
          _count: true,
        }),

        // Category distribution
        prisma.quest.groupBy({
          by: ["category"],
          _count: true,
        }),
      ]);

    return {
      userGrowth,
      questActivity,
      transactions,
      categoryDistribution,
      period,
    };
  },

  /**
   * Get all transactions
   */
  async getAllTransactions(filters: any) {
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const { skip, take } = getPagination(page, limit);

    const where: any = {};

    if (filters.status) {
      where.status = filters.status;
    }

    const [transactions, total] = await Promise.all([
      prisma.transaction.findMany({
        where,
        skip,
        take,
        include: {
          quest: {
            select: {
              id: true,
              title: true,
            },
          },
          payer: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: { transactionDate: "desc" },
      }),
      prisma.transaction.count({ where }),
    ]);

    return {
      transactions,
      total,
      page,
      totalPages: getTotalPages(total, limit),
    };
  },
};
