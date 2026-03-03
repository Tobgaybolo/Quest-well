/**
 * Application Constants
 * All constant values, categories, and configuration
 */

import { QuestCategory } from "@/types/quest.types";
import type { SkillLevel, OrganizationType } from "@/types/common.types";

// Re-export types for convenience
export type { SkillLevel, OrganizationType } from "@/types/common.types";

// Quest Categories (must match backend Prisma enum)
export const QUEST_CATEGORIES: QuestCategory[] = [
  "Design",
  "Writing",
  "Data Entry",
  "Marketing",
  "Development",
  "Translation",
  "Other",
];

export const CATEGORY_COLORS: Record<QuestCategory, string> = {
  Design: "bg-purple-100 text-purple-700",
  Writing: "bg-blue-100 text-blue-700",
  "Data Entry": "bg-green-100 text-green-700",
  Marketing: "bg-pink-100 text-pink-700",
  Development: "bg-indigo-100 text-indigo-700",
  Translation: "bg-yellow-100 text-yellow-700",
  Other: "bg-gray-100 text-gray-700",
};

// Difficulty Levels
export const DIFFICULTY_LEVELS: SkillLevel[] = [
  "Beginner",
  "Intermediate",
  "Advanced",
];

export const DIFFICULTY_COLORS: Record<SkillLevel, string> = {
  Beginner: "bg-green-100 text-green-700",
  Intermediate: "bg-yellow-100 text-yellow-700",
  Advanced: "bg-red-100 text-red-700",
};

// Organization Types
export const ORGANIZATION_TYPES = ["Individual", "NGO", "Business"] as const;

// Work Types for Creators
export const WORK_TYPES = [
  "Design",
  "Writing",
  "Development",
  "Research",
  "Data Entry",
  "Other",
] as const;

// Sort Options
export const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "highest_pay", label: "Highest Payment" },
  { value: "deadline", label: "Deadline Soon" },
] as const;

// Routes
export const ROUTES = {
  HOME: "/",
  SIGNUP_CHOICE: "/signup-choice",
  SIGNUP: "/signup",
  LOGIN: "/login",
  BROWSE_QUESTS: "/quests",
  QUEST_DETAIL: "/quests/:id",
  CREATE_QUEST: "/create-quest",
  EDIT_QUEST: "/edit-quest/:id",
  AI_CHAT: "/ai-chat",
  DASHBOARD: "/dashboard",
  MY_APPLICATIONS: "/my-applications",
  MY_QUESTS: "/my-quests",
  APPLICATIONS: "/applications",
  PROFILE: "/profile/:id",
  MY_PROFILE: "/profile",
  SETTINGS: "/settings",
} as const;

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/api/auth/login",
    REGISTER: "/api/auth/register",
    LOGOUT: "/api/auth/logout",
    ME: "/api/auth/me",
  },
  QUESTS: {
    LIST: "/api/quests",
    DETAIL: "/api/quests/:id",
    CREATE: "/api/quests",
    UPDATE: "/api/quests/:id",
    DELETE: "/api/quests/:id",
    MY_QUESTS: "/api/quests/user/:userId",
    MARK_COMPLETE: "/api/quests/:id/mark-complete",
    APPROVE_COMPLETION: "/api/quests/:id/approve-completion",
    APPLICATIONS: "/api/quests/:id/applications",
    UPDATE_APPLICATION: "/api/quests/applications/:id",
  },
  APPLICATIONS: {
    APPLY: "/api/quests/:id/apply",
    MY_APPLICATIONS: "/api/applications",
    ACCEPT: "/api/applications/:id/accept",
    REJECT: "/api/applications/:id/reject",
  },
  USERS: {
    PROFILE: "/api/users/:id/profile",
    UPDATE: "/api/users/:id",
    STATS: "/api/users/:id/stats",
    QUESTS: "/api/users/:id/quests",
  },
  REVIEWS: {
    CREATE: "/api/reviews",
    USER_REVIEWS: "/api/reviews/user/:userId",
  },
  CHAT: {
    HISTORY: "/api/chat/history",
    SEND: "/api/chat/message",
  },
  NOTIFICATIONS: {
    LIST: "/api/notifications",
    MARK_READ: "/api/notifications/:id/read",
    MARK_ALL_READ: "/api/notifications/read-all",
  },
  SETTINGS: {
    GET: "/api/settings",
    UPDATE: "/api/settings",
  },
  ADMIN: {
    LOGIN: "/api/admin/login",
    STATS: "/api/admin/dashboard/stats",
    USERS: "/api/admin/users",
    UPDATE_USER: "/api/admin/users/:id",
    DELETE_USER: "/api/admin/users/:id",
    QUESTS: "/api/admin/quests",
    MODERATE_QUEST: "/api/admin/quests/:id",
    ANALYTICS: "/api/admin/analytics",
    TRANSACTIONS: "/api/admin/transactions",
    REPORTS: "/api/admin/reports",
    RESOLVE_REPORT: "/api/admin/reports/:id/resolve",
  },
} as const;

// Validation Rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  BIO_MAX_LENGTH: 500,
  QUEST_TITLE_MAX_LENGTH: 100,
  QUEST_DESCRIPTION_MAX_LENGTH: 2000,
  MIN_AGE: 16,
  MAX_AGE: 100,
} as const;

// UI Constants
export const ITEMS_PER_PAGE = 12;
export const MOBILE_BREAKPOINT = 768;
export const TABLET_BREAKPOINT = 1024;

// Time formats
export const DATE_FORMAT = "MMM DD, YYYY";
export const TIME_FORMAT = "hh:mm A";
export const DATETIME_FORMAT = "MMM DD, YYYY hh:mm A";

// Default values
export const DEFAULT_PROFILE_PICTURE = "/assets/images/default-avatar.png";
export const DEFAULT_QUEST_IMAGE = "/assets/images/default-quest.png";

// Success Messages
export const SUCCESS_MESSAGES = {
  QUEST_CREATED:
    "Quest posted successfully! It will appear in the quest board.",
  QUEST_UPDATED: "Quest updated successfully!",
  QUEST_DELETED: "Quest deleted successfully.",
  APPLICATION_SENT:
    "Application submitted! The quest creator will review it soon.",
  PROFILE_UPDATED: "Profile updated successfully!",
  SETTINGS_SAVED: "Settings saved successfully!",
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Network error. Please check your connection.",
  UNAUTHORIZED: "Please log in to continue.",
  FORBIDDEN: "You don't have permission to perform this action.",
  NOT_FOUND: "The requested resource was not found.",
  SERVER_ERROR: "Something went wrong. Please try again later.",
  VALIDATION_ERROR: "Please check your input and try again.",
} as const;
