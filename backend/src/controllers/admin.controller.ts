import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { adminService } from "../services/admin.service";
import ApiResponse from "../utils/ApiResponse";
import asyncHandler from "../utils/asyncHandler";

export const adminController = {
  /**
   * Get dashboard statistics
   * GET /api/admin/dashboard
   */
  getDashboardStats: asyncHandler(async (_req: AuthRequest, res: Response) => {
    const stats = await adminService.getDashboardStats();

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { stats },
          "Dashboard statistics retrieved successfully",
        ),
      );
  }),

  /**
   * Get all users
   * GET /api/admin/users
   */
  getAllUsers: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { role, status, search, page, limit } = req.query;

    const result = await adminService.getAllUsers({
      role: role as string,
      status: status as string,
      search: search as string,
      page: page ? parseInt(page as string) : 1,
      limit: limit ? parseInt(limit as string) : 20,
    });

    res
      .status(200)
      .json(new ApiResponse(200, result, "Users retrieved successfully"));
  }),

  /**
   * Get user details
   * GET /api/admin/users/:id
   */
  getUserDetails: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const user = await adminService.getUserDetails(id);

    res
      .status(200)
      .json(
        new ApiResponse(200, { user }, "User details retrieved successfully"),
      );
  }),

  /**
   * Suspend user
   * PUT /api/admin/users/:id/suspend
   */
  suspendUser: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const { reason } = req.body;

    const result = await adminService.suspendUser(id, req.user.id, reason);

    res
      .status(200)
      .json(new ApiResponse(200, result, "User suspended successfully"));
  }),

  /**
   * Ban user
   * PUT /api/admin/users/:id/ban
   */
  banUser: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const { reason } = req.body;

    const result = await adminService.banUser(id, req.user.id, reason);

    res
      .status(200)
      .json(new ApiResponse(200, result, "User banned successfully"));
  }),

  /**
   * Activate user
   * PUT /api/admin/users/:id/activate
   */
  activateUser: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const result = await adminService.activateUser(id, req.user.id);

    res
      .status(200)
      .json(new ApiResponse(200, result, "User activated successfully"));
  }),

  /**
   * Get all quests
   * GET /api/admin/quests
   */
  getAllQuests: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { status, flagged, page, limit } = req.query;

    const result = await adminService.getAllQuests({
      status: status as string,
      flagged: flagged as string,
      page: page ? parseInt(page as string) : 1,
      limit: limit ? parseInt(limit as string) : 20,
    });

    res
      .status(200)
      .json(new ApiResponse(200, result, "Quests retrieved successfully"));
  }),

  /**
   * Remove quest
   * DELETE /api/admin/quests/:id
   */
  removeQuest: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const { reason } = req.body;

    const result = await adminService.removeQuest(id, req.user.id, reason);

    res
      .status(200)
      .json(new ApiResponse(200, result, "Quest removed successfully"));
  }),

  /**
   * Get all reports
   * GET /api/admin/reports
   */
  getAllReports: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { type, status, priority, page, limit } = req.query;

    const result = await adminService.getAllReports({
      type: type as string,
      status: status as string,
      priority: priority as string,
      page: page ? parseInt(page as string) : 1,
      limit: limit ? parseInt(limit as string) : 20,
    });

    res
      .status(200)
      .json(new ApiResponse(200, result, "Reports retrieved successfully"));
  }),

  /**
   * Resolve report
   * PUT /api/admin/reports/:id
   */
  resolveReport: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const { resolution, adminNotes } = req.body;

    const result = await adminService.resolveReport(id, req.user.id, {
      resolution,
      adminNotes,
    });

    res
      .status(200)
      .json(new ApiResponse(200, result, "Report resolved successfully"));
  }),

  /**
   * Get analytics
   * GET /api/admin/analytics
   */
  getAnalytics: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { period } = req.query;

    const analytics = await adminService.getAnalytics(period as string);

    res
      .status(200)
      .json(
        new ApiResponse(200, { analytics }, "Analytics retrieved successfully"),
      );
  }),

  /**
   * Get all transactions
   * GET /api/admin/transactions
   */
  getAllTransactions: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { status, page, limit } = req.query;

    const result = await adminService.getAllTransactions({
      status: status as string,
      page: page ? parseInt(page as string) : 1,
      limit: limit ? parseInt(limit as string) : 20,
    });

    res
      .status(200)
      .json(
        new ApiResponse(200, result, "Transactions retrieved successfully"),
      );
  }),
};
