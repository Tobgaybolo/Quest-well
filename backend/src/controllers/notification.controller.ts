import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { notificationService } from "../services/notification.service";
import ApiResponse from "../utils/ApiResponse";
import asyncHandler from "../utils/asyncHandler";

export const notificationController = {
  /**
   * Get user notifications
   * GET /api/notifications
   */
  getUserNotifications: asyncHandler(
    async (req: AuthRequest, res: Response) => {
      const { limit } = req.query;

      const notifications = await notificationService.getUserNotifications(
        req.user.id,
        limit ? parseInt(limit as string) : 50,
      );

      const unreadCount = await notificationService.getUnreadCount(req.user.id);

      res
        .status(200)
        .json(
          new ApiResponse(
            200,
            { notifications, unreadCount },
            "Notifications retrieved successfully",
          ),
        );
    },
  ),

  /**
   * Mark notification as read
   * PUT /api/notifications/:id/read
   */
  markAsRead: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const notification = await notificationService.markAsRead(id, req.user.id);

    res
      .status(200)
      .json(
        new ApiResponse(200, { notification }, "Notification marked as read"),
      );
  }),

  /**
   * Mark all notifications as read
   * PUT /api/notifications/read-all
   */
  markAllAsRead: asyncHandler(async (req: AuthRequest, res: Response) => {
    await notificationService.markAllAsRead(req.user.id);

    res
      .status(200)
      .json(new ApiResponse(200, null, "All notifications marked as read"));
  }),

  /**
   * Delete notification
   * DELETE /api/notifications/:id
   */
  deleteNotification: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    await notificationService.deleteNotification(id, req.user.id);

    res
      .status(200)
      .json(new ApiResponse(200, null, "Notification deleted successfully"));
  }),
};
