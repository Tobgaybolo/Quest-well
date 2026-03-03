import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { questService } from "../services/quest.service";
import ApiResponse from "../utils/ApiResponse";
import asyncHandler from "../utils/asyncHandler";
import ApiError from "../utils/ApiError";

export const questController = {
  /**
   * Get all quests with filters
   * GET /api/quests
   */
  getAllQuests: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { category, difficulty, search, page, limit, sortBy, status } =
      req.query;

    const result = await questService.getQuests({
      category: category as string,
      difficulty: difficulty as string,
      search: search as string,
      status: status as any,
      page: page ? parseInt(page as string) : 1,
      limit: limit ? parseInt(limit as string) : 20,
      sortBy: sortBy as string,
    });

    res
      .status(200)
      .json(new ApiResponse(200, result, "Quests retrieved successfully"));
  }),

  /**
   * Get quest by ID
   * GET /api/quests/:id
   */
  getQuestById: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const quest = await questService.getQuestById(id);

    res
      .status(200)
      .json(new ApiResponse(200, { quest }, "Quest retrieved successfully"));
  }),

  /**
   * Create new quest
   * POST /api/quests
   */
  createQuest: asyncHandler(async (req: AuthRequest, res: Response) => {
    // Check if user is a creator
    if (req.user.role !== "CREATOR") {
      throw new ApiError(403, "Only creators can post quests");
    }

    const quest = await questService.createQuest(req.user.id, req.body);

    res
      .status(201)
      .json(new ApiResponse(201, { quest }, "Quest created successfully"));
  }),

  /**
   * Update quest
   * PUT /api/quests/:id
   */
  updateQuest: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const quest = await questService.updateQuest(id, req.user.id, req.body);

    res
      .status(200)
      .json(new ApiResponse(200, { quest }, "Quest updated successfully"));
  }),

  /**
   * Delete quest
   * DELETE /api/quests/:id
   */
  deleteQuest: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    await questService.deleteQuest(id, req.user.id);

    res
      .status(200)
      .json(new ApiResponse(200, null, "Quest deleted successfully"));
  }),

  /**
   * Apply to quest
   * POST /api/quests/:id/apply
   */
  applyToQuest: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const { coverLetter, proposedTimeline } = req.body;

    // Check if user is a taker
    if (req.user.role !== "TAKER") {
      throw new ApiError(403, "Only quest takers can apply to quests");
    }

    const application = await questService.applyToQuest(id, req.user.id, {
      coverLetter,
      proposedTimeline,
    });

    res
      .status(201)
      .json(
        new ApiResponse(
          201,
          { application },
          "Application submitted successfully",
        ),
      );
  }),

  /**
   * Get quest applications
   * GET /api/quests/:id/applications
   */
  getQuestApplications: asyncHandler(
    async (req: AuthRequest, res: Response) => {
      const { id } = req.params;

      const applications = await questService.getQuestApplications(
        id,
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
    },
  ),

  /**
   * Update application status
   * PUT /api/quests/applications/:id
   */
  updateApplicationStatus: asyncHandler(
    async (req: AuthRequest, res: Response) => {
      const { id } = req.params;
      const { status } = req.body;

      const application = await questService.updateApplicationStatus(
        id,
        req.user.id,
        status,
      );

      res
        .status(200)
        .json(
          new ApiResponse(
            200,
            { application },
            "Application status updated successfully",
          ),
        );
    },
  ),

  /**
   * Mark quest as complete (Taker marks work done)
   * POST /api/quests/:id/mark-complete
   */
  markComplete: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const quest = await questService.markQuestComplete(id, req.user.id);

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { quest },
          "Quest marked as complete. Awaiting creator approval.",
        ),
      );
  }),

  /**
   * Approve quest completion (Creator approves and finalizes)
   * POST /api/quests/:id/approve-completion
   */
  approveCompletion: asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const quest = await questService.approveQuestCompletion(id, req.user.id);

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { quest },
          "Quest completion approved. Quest is now complete!",
        ),
      );
  }),
};
