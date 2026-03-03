/**
 * API Service Layer
 * Centralized API calls for the entire application
 */

import { api, buildEndpoint } from "./api";
import { API_ENDPOINTS } from "./constants";
import { User, LoginCredentials, SignupData } from "@/types/user.types";
import { Quest, QuestDetail, CreateQuestData } from "@/types/quest.types";
import { ChatMessage } from "@/types/chat.types";

// ============================================================================
// AUTH SERVICES
// ============================================================================

export const authService = {
  login: async (credentials: LoginCredentials) => {
    const response = await api.post<{
      success: boolean;
      data: { token: string; user: User };
    }>(API_ENDPOINTS.AUTH.LOGIN, credentials);
    return response.data;
  },

  signupTaker: async (data: SignupData) => {
    const response = await api.post<{
      success: boolean;
      data: { token: string; user: User };
    }>(API_ENDPOINTS.AUTH.SIGNUP_TAKER, data);
    return response.data;
  },

  signupCreator: async (data: SignupData) => {
    const response = await api.post<{
      success: boolean;
      data: { token: string; user: User };
    }>(API_ENDPOINTS.AUTH.SIGNUP_CREATOR, data);
    return response.data;
  },

  logout: async () => {
    await api.post(API_ENDPOINTS.AUTH.LOGOUT);
  },

  getMe: async () => {
    const response = await api.get<{ success: boolean; data: User }>(
      API_ENDPOINTS.AUTH.ME,
    );
    return response.data;
  },
};

// ============================================================================
// QUEST SERVICES
// ============================================================================

export const questService = {
  getQuests: async (params?: {
    search?: string;
    category?: string;
    difficulty?: string;
    sortBy?: string;
  }) => {
    const queryParams = new URLSearchParams();
    if (params?.search) queryParams.append("search", params.search);
    if (params?.category && params.category !== "all") {
      queryParams.append("category", params.category);
    }
    if (params?.difficulty && params.difficulty !== "all") {
      queryParams.append("difficulty", params.difficulty);
    }
    if (params?.sortBy) queryParams.append("sortBy", params.sortBy);

    const queryString = queryParams.toString();
    const endpoint = queryString
      ? `${API_ENDPOINTS.QUESTS.LIST}?${queryString}`
      : API_ENDPOINTS.QUESTS.LIST;

    const response = await api.get<{ success: boolean; data: Quest[] }>(
      endpoint,
    );
    return response.data;
  },

  getQuestById: async (id: string) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.QUESTS.DETAIL, { id });
    const response = await api.get<{ success: boolean; data: QuestDetail }>(
      endpoint,
    );
    return response.data;
  },

  createQuest: async (data: CreateQuestData) => {
    const response = await api.post<{ success: boolean; data: Quest }>(
      API_ENDPOINTS.QUESTS.CREATE,
      data,
    );
    return response.data;
  },

  updateQuest: async (id: string, data: Partial<CreateQuestData>) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.QUESTS.UPDATE, { id });
    const response = await api.put<{ success: boolean; data: Quest }>(
      endpoint,
      data,
    );
    return response.data;
  },

  deleteQuest: async (id: string) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.QUESTS.DELETE, { id });
    await api.delete(endpoint);
  },

  getUserQuests: async (userId: string) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.QUESTS.MY_QUESTS, { userId });
    const response = await api.get<{ success: boolean; data: Quest[] }>(
      endpoint,
    );
    return response.data;
  },
};

// ============================================================================
// APPLICATION SERVICES
// ============================================================================

export const applicationService = {
  applyToQuest: async (questId: string, coverLetter: string) => {
    const response = await api.post<{ success: boolean }>(
      API_ENDPOINTS.APPLICATIONS.APPLY,
      { questId, coverLetter },
    );
    return response;
  },

  getMyApplications: async () => {
    const response = await api.get<{ success: boolean; data: any[] }>(
      API_ENDPOINTS.APPLICATIONS.MY_APPLICATIONS,
    );
    return response.data;
  },

  acceptApplication: async (id: string) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.APPLICATIONS.ACCEPT, { id });
    await api.patch(endpoint);
  },

  rejectApplication: async (id: string) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.APPLICATIONS.REJECT, { id });
    await api.patch(endpoint);
  },
};

// ============================================================================
// USER SERVICES
// ============================================================================

export const userService = {
  getProfile: async (id: string) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.USERS.PROFILE, { id });
    const response = await api.get<{ success: boolean; data: User }>(endpoint);
    return response.data;
  },

  updateProfile: async (id: string, data: Partial<User>) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.USERS.UPDATE, { id });
    const response = await api.put<{ success: boolean; data: User }>(
      endpoint,
      data,
    );
    return response.data;
  },

  getStats: async (id: string) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.USERS.STATS, { id });
    const response = await api.get<{ success: boolean; data: any }>(endpoint);
    return response.data;
  },

  getUserQuests: async (id: string) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.USERS.QUESTS, { id });
    const response = await api.get<{ success: boolean; data: Quest[] }>(
      endpoint,
    );
    return response.data;
  },
};

// ============================================================================
// REVIEW SERVICES
// ============================================================================

export const reviewService = {
  createReview: async (data: {
    questId: string;
    revieweeId: string;
    rating: number;
    comment: string;
  }) => {
    await api.post(API_ENDPOINTS.REVIEWS.CREATE, data);
  },

  getUserReviews: async (userId: string) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.REVIEWS.USER_REVIEWS, {
      userId,
    });
    const response = await api.get<{ success: boolean; data: any[] }>(endpoint);
    return response.data;
  },
};

// ============================================================================
// CHAT SERVICES
// ============================================================================

export const chatService = {
  getChatHistory: async () => {
    const response = await api.get<{ success: boolean; data: ChatMessage[] }>(
      API_ENDPOINTS.CHAT.HISTORY,
    );
    return response.data;
  },

  sendMessage: async (message: string) => {
    const response = await api.post<{ success: boolean; data: ChatMessage }>(
      API_ENDPOINTS.CHAT.SEND,
      { message },
    );
    return response.data;
  },
};

// ============================================================================
// NOTIFICATION SERVICES
// ============================================================================

export const notificationService = {
  getNotifications: async () => {
    const response = await api.get<{ success: boolean; data: any[] }>(
      API_ENDPOINTS.NOTIFICATIONS.LIST,
    );
    return response.data;
  },

  markAsRead: async (id: string) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.NOTIFICATIONS.MARK_READ, {
      id,
    });
    await api.patch(endpoint);
  },

  markAllAsRead: async () => {
    await api.patch(API_ENDPOINTS.NOTIFICATIONS.MARK_ALL_READ);
  },
};

// ============================================================================
// SETTINGS SERVICES
// ============================================================================

export const settingsService = {
  getSettings: async () => {
    const response = await api.get<{ success: boolean; data: any }>(
      API_ENDPOINTS.SETTINGS.GET,
    );
    return response.data;
  },

  updateSettings: async (data: any) => {
    const response = await api.put<{ success: boolean; data: any }>(
      API_ENDPOINTS.SETTINGS.UPDATE,
      data,
    );
    return response.data;
  },
};

// ============================================================================
// ADMIN SERVICES
// ============================================================================

export const adminService = {
  login: async (credentials: {
    email: string;
    password: string;
    twoFactorCode?: string;
  }) => {
    const response = await api.post<{
      success: boolean;
      data: { token: string; admin: any };
    }>(API_ENDPOINTS.ADMIN.LOGIN, credentials);
    return response.data;
  },

  getDashboardStats: async () => {
    const response = await api.get<{ success: boolean; data: any }>(
      API_ENDPOINTS.ADMIN.STATS,
    );
    return response.data;
  },

  getAllUsers: async () => {
    const response = await api.get<{ success: boolean; data: User[] }>(
      API_ENDPOINTS.ADMIN.USERS,
    );
    return response.data;
  },

  updateUser: async (id: string, data: any) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.ADMIN.UPDATE_USER, { id });
    await api.put(endpoint, data);
  },

  deleteUser: async (id: string) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.ADMIN.DELETE_USER, { id });
    await api.delete(endpoint);
  },

  getAllQuests: async () => {
    const response = await api.get<{ success: boolean; data: Quest[] }>(
      API_ENDPOINTS.ADMIN.QUESTS,
    );
    return response.data;
  },

  moderateQuest: async (id: string, data: any) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.ADMIN.MODERATE_QUEST, { id });
    await api.put(endpoint, data);
  },

  getAnalytics: async () => {
    const response = await api.get<{ success: boolean; data: any }>(
      API_ENDPOINTS.ADMIN.ANALYTICS,
    );
    return response.data;
  },

  getTransactions: async () => {
    const response = await api.get<{ success: boolean; data: any[] }>(
      API_ENDPOINTS.ADMIN.TRANSACTIONS,
    );
    return response.data;
  },

  getReports: async () => {
    const response = await api.get<{ success: boolean; data: any[] }>(
      API_ENDPOINTS.ADMIN.REPORTS,
    );
    return response.data;
  },

  resolveReport: async (id: string, action: string) => {
    const endpoint = buildEndpoint(API_ENDPOINTS.ADMIN.RESOLVE_REPORT, { id });
    await api.post(endpoint, { action });
  },
};
