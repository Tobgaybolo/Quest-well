/**
 * User Type Definitions
 * Types related to users, profiles, and authentication
 */

import { UserRole, SkillLevel, OrganizationType } from "./common.types";

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  age?: number;
  profilePicture?: string;
  bio?: string;
  rating: number;
  memberSince: string;
  isActive: boolean;

  // Quest Taker specific fields
  skillLevel?: SkillLevel;
  occupation?: string;
  skills?: string[];

  // Quest Creator specific fields
  organizationName?: string;
  organizationType?: OrganizationType;
  helpNeeded?: string;

  // Stats
  totalEarnings?: number;
  completedQuests?: number;
  questsInProgress?: number;
  questsPosted?: number;
}

export interface UserProfile extends User {
  completedWork?: CompletedWork[];
  postedQuests?: UserQuest[];
  reviews?: Review[];
}

export interface CompletedWork {
  id: string;
  questId: string;
  questTitle: string;
  category: string;
  paymentEarned: number;
  rating: number;
  completedDate: string;
  review?: string;
}

export interface UserQuest {
  id: string;
  title: string;
  status: "active" | "completed" | "cancelled";
  applicants: number;
  postedDate: string;
}

export interface Review {
  id: string;
  reviewerId: string;
  reviewerName: string;
  reviewerPicture?: string;
  rating: number;
  comment: string;
  date: string;
  questTitle: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface SignupData {
  email: string;
  password: string;
  fullName: string;
  age: number;
  role: UserRole;

  // Quest Taker fields
  skillLevel?: SkillLevel;
  occupation?: string;
  bio?: string;

  // Quest Creator fields
  organizationName?: string;
  organizationType?: OrganizationType;
  helpNeeded?: string;
}

export interface UserStats {
  totalEarnings: number;
  completedQuests: number;
  inProgress: number;
  rating: number;
  earningsOverTime: EarningsData[];
  questsByCategory: CategoryData[];
}

export interface EarningsData {
  date: string;
  amount: number;
}

export interface CategoryData {
  category: string;
  count: number;
  earnings: number;
}

export interface ActivityItem {
  id: string;
  type: "completed" | "applied" | "message" | "payment";
  title: string;
  description: string;
  date: string;
  amount?: number;
}

export interface NotificationSettings {
  emailNotifications: boolean;
  newQuestAlerts: boolean;
  applicationUpdates: boolean;
  paymentNotifications: boolean;
  aiChatReminders: boolean;
}

export interface AccountSettings {
  fullName: string;
  email: string;
  currentPassword?: string;
  newPassword?: string;
  profilePicture?: string;
}
