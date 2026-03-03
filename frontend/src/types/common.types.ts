/**
 * Common Type Definitions
 * Shared types used across the application
 */

export type UserRole = "quest_taker" | "quest_creator";

export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

export type OrganizationType = "Individual" | "NGO" | "Business";

export type QuestStatus = "active" | "in_progress" | "completed" | "cancelled";

export type NotificationType =
  | "quest_update"
  | "application"
  | "payment"
  | "message"
  | "ai_chat";

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface FilterOptions {
  search?: string;
  category?: string;
  difficulty?: SkillLevel;
  sortBy?: "newest" | "highest_pay" | "deadline";
}
