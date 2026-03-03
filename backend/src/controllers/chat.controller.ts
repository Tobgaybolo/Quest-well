import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { chatService } from "../services/chat.service";
import ApiResponse from "../utils/ApiResponse";
import asyncHandler from "../utils/asyncHandler";

export const chatController = {
  /**
   * Get chat history
   * GET /api/chat
   */
  getChatHistory: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { limit, sessionId } = req.query;

    const messages = await chatService.getChatHistory(
      req.user.id,
      limit ? parseInt(limit as string) : 50,
      sessionId as string,
    );

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { messages },
          "Chat history retrieved successfully",
        ),
      );
  }),

  /**
   * Send message to AI
   * POST /api/chat/message
   */
  sendMessage: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { content, sessionId } = req.body;

    const { userMessage, aiMessage } = await chatService.sendMessage(
      req.user.id,
      content,
      sessionId,
    );

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { userMessage, aiMessage },
          "Message sent successfully",
        ),
      );
  }),

  /**
   * Clear chat history
   * DELETE /api/chat
   */
  clearChatHistory: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { sessionId } = req.query;

    await chatService.clearChatHistory(req.user.id, sessionId as string);

    res
      .status(200)
      .json(new ApiResponse(200, null, "Chat history cleared successfully"));
  }),
};
