/**
 * Admin Panel Constants
 */

/**
 * Admin Routes
 */
export const ADMIN_ROUTES = {
  ADMIN_LOGIN: "/admin/login",
  ADMIN_DASHBOARD: "/admin/dashboard",
  USER_MANAGEMENT: "/admin/users",
  QUEST_MANAGEMENT: "/admin/quests",
  REPORTS: "/admin/reports",
  PAYMENTS: "/admin/payments",
  ANALYTICS: "/admin/analytics",
  SETTINGS: "/admin/settings",
  SUPPORT_TICKETS: "/admin/support",
} as const;

/**
 * Admin Roles with Permissions
 */
export const ADMIN_ROLES = {
  super_admin: {
    label: "Super Admin",
    permissions: ["all"],
    description: "Full access to everything",
  },
  moderator: {
    label: "Moderator",
    permissions: ["users", "quests", "reports", "moderation"],
    description: "User/Quest management and reports",
  },
  support: {
    label: "Support",
    permissions: ["support_tickets", "users_read"],
    description: "Support tickets and basic user info",
  },
  analyst: {
    label: "Analyst",
    permissions: ["analytics_read", "reports_read"],
    description: "Read-only analytics access",
  },
} as const;

/**
 * Report Categories
 */
export const REPORT_CATEGORIES = [
  { value: "spam", label: "Spam" },
  { value: "inappropriate_content", label: "Inappropriate Content" },
  { value: "scam", label: "Scam/Fraud" },
  { value: "harassment", label: "Harassment" },
  { value: "fake_profile", label: "Fake Profile" },
  { value: "payment_issue", label: "Payment Issue" },
  { value: "quality_issue", label: "Quality Issue" },
  { value: "other", label: "Other" },
] as const;

/**
 * Report Status Labels
 */
export const REPORT_STATUS_LABELS = {
  pending: { label: "Pending", color: "warning" },
  reviewed: { label: "Reviewed", color: "info" },
  resolved: { label: "Resolved", color: "success" },
  dismissed: { label: "Dismissed", color: "gray" },
} as const;

/**
 * Transaction Status Labels
 */
export const TRANSACTION_STATUS_LABELS = {
  success: { label: "Success", color: "success" },
  pending: { label: "Pending", color: "warning" },
  failed: { label: "Failed", color: "danger" },
  disputed: { label: "Disputed", color: "danger" },
  refunded: { label: "Refunded", color: "gray" },
} as const;

/**
 * Payment Methods
 */
export const PAYMENT_METHODS = [
  { value: "card", label: "Credit/Debit Card" },
  { value: "bank_transfer", label: "Bank Transfer" },
  { value: "mobile_money", label: "Mobile Money" },
  { value: "other", label: "Other" },
] as const;

/**
 * Ticket Categories
 */
export const TICKET_CATEGORIES = [
  { value: "technical", label: "Technical Issue" },
  { value: "payment", label: "Payment Problem" },
  { value: "account", label: "Account Issue" },
  { value: "quest", label: "Quest Related" },
  { value: "other", label: "Other" },
] as const;

/**
 * Ticket Priority Labels
 */
export const TICKET_PRIORITY_LABELS = {
  high: { label: "High", color: "danger" },
  medium: { label: "Medium", color: "warning" },
  low: { label: "Low", color: "info" },
} as const;

/**
 * User Account Status Labels
 */
export const USER_STATUS_LABELS = {
  active: { label: "Active", color: "success" },
  suspended: { label: "Suspended", color: "warning" },
  banned: { label: "Banned", color: "danger" },
  pending_verification: { label: "Pending Verification", color: "info" },
} as const;

/**
 * Admin Action Types
 */
export const ADMIN_ACTIONS = {
  USER_SUSPENDED: "user_suspended",
  USER_BANNED: "user_banned",
  USER_VERIFIED: "user_verified",
  QUEST_FLAGGED: "quest_flagged",
  QUEST_REMOVED: "quest_removed",
  REPORT_RESOLVED: "report_resolved",
  TRANSACTION_REFUNDED: "transaction_refunded",
  TICKET_RESOLVED: "ticket_resolved",
  SETTINGS_UPDATED: "settings_updated",
} as const;

/**
 * Auto-Flag Keywords
 */
export const AUTO_FLAG_KEYWORDS = [
  "scam",
  "fraud",
  "fake",
  "illegal",
  "drugs",
  "weapons",
  "explicit",
  "adult",
  "gambling",
];

/**
 * Chart Colors
 */
export const CHART_COLORS = {
  primary: "#3B82F6",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
  purple: "#9333EA",
  pink: "#EC4899",
  teal: "#14B8A6",
  indigo: "#6366F1",
};

/**
 * Table Pagination Options
 */
export const PAGINATION_OPTIONS = [50, 100, 200];

/**
 * Date Range Presets
 */
export const DATE_RANGE_PRESETS = [
  { label: "Today", value: "today" },
  { label: "This Week", value: "week" },
  { label: "This Month", value: "month" },
  { label: "This Year", value: "year" },
  { label: "Custom", value: "custom" },
];

/**
 * Admin Success Messages
 */
export const ADMIN_SUCCESS_MESSAGES = {
  USER_SUSPENDED: "User suspended successfully",
  USER_BANNED: "User banned successfully",
  QUEST_FLAGGED: "Quest flagged successfully",
  QUEST_REMOVED: "Quest removed successfully",
  REPORT_RESOLVED: "Report resolved successfully",
  TRANSACTION_REFUNDED: "Transaction refunded successfully",
  TICKET_RESOLVED: "Ticket marked as resolved",
  SETTINGS_SAVED: "Settings saved successfully",
};

/**
 * Admin Error Messages
 */
export const ADMIN_ERROR_MESSAGES = {
  UNAUTHORIZED: "Unauthorized access",
  INVALID_ACTION: "Invalid action",
  USER_NOT_FOUND: "User not found",
  QUEST_NOT_FOUND: "Quest not found",
  REPORT_NOT_FOUND: "Report not found",
  TRANSACTION_NOT_FOUND: "Transaction not found",
  TICKET_NOT_FOUND: "Ticket not found",
  GENERIC_ERROR: "An error occurred. Please try again.",
};
