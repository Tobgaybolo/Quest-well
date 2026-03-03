/**
 * Admin Panel Type Definitions
 */

export type AdminRole = "super_admin" | "moderator" | "support" | "analyst";

export type ReportType = "user" | "quest" | "payment" | "chat" | "other";
export type ReportStatus = "pending" | "reviewed" | "resolved" | "dismissed";
export type ReportPriority = "high" | "medium" | "low";

export type TransactionStatus =
  | "success"
  | "pending"
  | "failed"
  | "disputed"
  | "refunded";
export type PaymentMethod = "card" | "bank_transfer" | "mobile_money" | "other";

export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
export type TicketPriority = "high" | "medium" | "low";
export type TicketCategory =
  | "technical"
  | "payment"
  | "account"
  | "quest"
  | "other";

export type UserAccountStatus =
  | "active"
  | "suspended"
  | "banned"
  | "pending_verification";

/**
 * Admin User Interface
 */
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  permissions: string[];
  profilePicture?: string;
  lastLogin?: Date;
  createdAt: Date;
}

/**
 * Report Interface
 */
export interface Report {
  id: string;
  type: ReportType;
  reportedBy: {
    id: string;
    name: string;
    email: string;
  };
  reportedAgainst: {
    id: string;
    name?: string;
    type: "user" | "quest";
  };
  reason: string;
  category: string;
  description: string;
  evidence?: string[];
  priority: ReportPriority;
  status: ReportStatus;
  reviewedBy?: string;
  adminNotes?: string;
  resolution?: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Transaction Interface
 */
export interface Transaction {
  id: string;
  transactionNumber: string;
  date: Date;
  payer: {
    id: string;
    name: string;
    email: string;
  };
  payee: {
    id: string;
    name: string;
    email: string;
  };
  questId: string;
  questTitle: string;
  amount: number;
  platformFee: number;
  netAmount: number;
  status: TransactionStatus;
  paymentMethod: PaymentMethod;
  disputeReason?: string;
  refundAmount?: number;
}

/**
 * Support Ticket Message
 */
export interface TicketMessage {
  id: string;
  ticketId: string;
  senderId: string;
  senderName: string;
  senderRole: "user" | "admin";
  message: string;
  attachments?: string[];
  createdAt: Date;
}

/**
 * Support Ticket Interface
 */
export interface SupportTicket {
  id: string;
  ticketNumber: string;
  subject: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  messages: TicketMessage[];
  assignedTo?: {
    id: string;
    name: string;
  };
  relatedQuestId?: string;
  relatedTransactionId?: string;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
}

/**
 * Platform User (for admin management)
 */
export interface PlatformUser {
  id: string;
  fullName: string;
  email: string;
  role: "quest_taker" | "quest_creator";
  status: UserAccountStatus;
  profilePicture?: string;
  registrationDate: Date;
  lastActive: Date;
  isVerified: boolean;
  completedQuests?: number;
  postedQuests?: number;
  totalEarnings?: number;
  totalSpent?: number;
  rating: number;
  reviewCount: number;
  reportsAgainst: number;
  reportsBy: number;
}

/**
 * Platform Quest (for admin management)
 */
export interface PlatformQuest {
  id: string;
  title: string;
  category: string;
  creator: {
    id: string;
    name: string;
  };
  payment: number;
  status:
    | "active"
    | "in_progress"
    | "completed"
    | "cancelled"
    | "flagged"
    | "removed";
  postedDate: Date;
  deadline: Date;
  applicantsCount: number;
  reportsCount: number;
  isFlagged: boolean;
  flagReason?: string;
  completionRate?: number;
}

/**
 * Audit Log Entry
 */
export interface AuditLog {
  id: string;
  adminId: string;
  adminName: string;
  action: string;
  targetType:
    | "user"
    | "quest"
    | "report"
    | "transaction"
    | "ticket"
    | "settings";
  targetId: string;
  changes?: {
    before: any;
    after: any;
  };
  reason?: string;
  ipAddress: string;
  timestamp: Date;
}

/**
 * Platform Stats
 */
export interface PlatformStats {
  totalUsers: number;
  userGrowth: number;
  activeQuests: number;
  totalEarnings: number;
  earningsGrowth: number;
  pendingReports: number;
  newSignupsToday: number;
  flaggedContent: number;
}

/**
 * Analytics Data
 */
export interface AnalyticsData {
  timeRange: string;
  userMetrics: {
    total: number;
    newRegistrations: number;
    activeUsers: number;
    churnRate: number;
    retention: number;
  };
  questMetrics: {
    totalPosted: number;
    completionRate: number;
    averageCompletionTime: number;
    successRate: number;
  };
  financialMetrics: {
    transactionVolume: number;
    platformRevenue: number;
    averageTransactionSize: number;
  };
  engagementMetrics: {
    aiChatUsage: number;
    averageSessionDuration: number;
    bounceRate: number;
  };
}
