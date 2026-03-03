/**
 * Quest Context
 * Global quest data and filtering state management with real API integration
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  Quest,
  QuestFilters,
  QuestDetail,
  QuestContextState,
} from "@/types/quest.types";
import { api } from "@/utils/api";
import { API_ENDPOINTS } from "@/utils/constants";
import { transformBackendQuest } from "@/utils/helpers";

interface QuestContextType extends QuestContextState {
  fetchQuests: (filters?: QuestFilters) => Promise<void>;
  getQuestById: (id: string) => Promise<QuestDetail | null>;
  setFilters: (filters: QuestFilters) => void;
  applyToQuest: (
    questId: string,
    coverLetter: string,
    proposedTimeline: string,
  ) => Promise<void>;
  saveQuest: (questId: string) => Promise<void>;
  deleteQuest: (questId: string) => Promise<void>;
  markQuestComplete: (questId: string) => Promise<void>;
  approveQuestCompletion: (questId: string) => Promise<void>;
}

const QuestContext = createContext<QuestContextType | undefined>(undefined);

export const useQuests = () => {
  const context = useContext(QuestContext);
  if (!context) {
    throw new Error("useQuests must be used within a QuestProvider");
  }
  return context;
};

interface QuestProviderProps {
  children: ReactNode;
}

export const QuestProvider: React.FC<QuestProviderProps> = ({ children }) => {
  const [quests, setQuests] = useState<Quest[]>([]);
  const [filters, setFilters] = useState<QuestFilters>({
    search: "",
    category: "all",
    difficulty: "all",
    sortBy: "newest",
  });
  const [selectedQuest, setSelectedQuest] = useState<QuestDetail | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch quests on mount and when filters change
  useEffect(() => {
    fetchQuests(filters);
  }, [filters]);

  const fetchQuests = async (newFilters?: QuestFilters) => {
    setIsLoading(true);
    setError(null);

    try {
      const activeFilters = newFilters || filters;

      // Build query params
      const params = new URLSearchParams();
      if (activeFilters.search) params.append("search", activeFilters.search);
      if (activeFilters.category && activeFilters.category !== "all") {
        params.append("category", activeFilters.category);
      }
      if (activeFilters.difficulty && activeFilters.difficulty !== "all") {
        params.append("difficulty", activeFilters.difficulty);
      }
      if (activeFilters.sortBy) params.append("sortBy", activeFilters.sortBy);

      const queryString = params.toString();
      const endpoint = queryString
        ? `${API_ENDPOINTS.QUESTS.LIST}?${queryString}`
        : API_ENDPOINTS.QUESTS.LIST;

      const response = await api.get<{
        success: boolean;
        data: {
          quests: any[];
          total: number;
          page: number;
          totalPages: number;
        };
      }>(endpoint);

      // Transform backend quests to frontend format
      const transformedQuests: Quest[] = response.data.quests.map(
        transformBackendQuest,
      );

      // Check which quests are saved (from localStorage for now)
      const savedQuests = JSON.parse(
        localStorage.getItem("savedQuests") || "[]",
      );
      const questsWithSavedFlag = transformedQuests.map((quest) => ({
        ...quest,
        isSaved: savedQuests.includes(quest.id),
      }));

      setQuests(questsWithSavedFlag);
    } catch (err) {
      setError("Failed to fetch quests");
      console.error("Fetch quests error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const getQuestById = async (id: string): Promise<QuestDetail | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.get<{ success: boolean; data: any }>(
        `${API_ENDPOINTS.QUESTS.LIST}/${id}`,
      );

      const backendQuest = response.data.quest;

      // Transform the quest
      const transformedQuest = transformBackendQuest(backendQuest);

      // Transform applications if they exist
      const transformedApplications =
        backendQuest.applications?.map((app: any) => ({
          id: app.id,
          questId: app.questId,
          applicantId: app.userId,
          applicantName: app.user?.name || "Unknown",
          applicantPicture: app.user?.profilePicture,
          applicantRating: app.user?.rating ? Number(app.user.rating) : 0,
          coverLetter: app.coverLetter || "",
          proposedTimeline: app.proposedTimeline || "",
          status: app.status.toLowerCase(), // ACCEPTED → accepted
          appliedDate: app.appliedAt,
        })) || [];

      // Create quest detail with additional fields
      const questDetail: QuestDetail = {
        ...transformedQuest,
        fullDescription: backendQuest.description, // Backend should provide this separately if needed
        similarQuests: [], // TODO: Fetch from backend or calculate
        applications: transformedApplications,
      };

      setSelectedQuest(questDetail);
      return questDetail;
    } catch (err) {
      setError("Failed to fetch quest details");
      console.error("Fetch quest detail error:", err);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const applyToQuest = async (
    questId: string,
    coverLetter: string,
    proposedTimeline: string,
  ) => {
    try {
      await api.post(`/api/quests/${questId}/apply`, {
        coverLetter,
        proposedTimeline,
      });

      // Update local state
      setQuests((prevQuests) =>
        prevQuests.map((quest) =>
          quest.id === questId
            ? { ...quest, hasApplied: true, applicants: quest.applicants + 1 }
            : quest,
        ),
      );
    } catch (err) {
      console.error("Apply to quest error:", err);
      throw new Error("Failed to submit application");
    }
  };

  const saveQuest = async (questId: string) => {
    try {
      // TODO: Backend needs /api/users/saved-quests endpoint
      // For now, store in localStorage as workaround
      const saved = JSON.parse(localStorage.getItem("savedQuests") || "[]");
      const index = saved.indexOf(questId);

      if (index > -1) {
        saved.splice(index, 1); // Remove
      } else {
        saved.push(questId); // Add
      }

      localStorage.setItem("savedQuests", JSON.stringify(saved));

      setQuests((prevQuests) =>
        prevQuests.map((quest) =>
          quest.id === questId ? { ...quest, isSaved: !quest.isSaved } : quest,
        ),
      );
    } catch (err) {
      console.error("Save quest error:", err);
      throw new Error("Failed to save quest");
    }
  };

  const markQuestComplete = async (questId: string) => {
    try {
      await api.post(
        API_ENDPOINTS.QUESTS.MARK_COMPLETE.replace(":id", questId),
        {},
      );

      // Refresh quest details to show updated status
      await getQuestById(questId);
    } catch (err: any) {
      console.error("Mark quest complete error:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to mark quest as complete";
      throw new Error(errorMessage);
    }
  };

  const approveQuestCompletion = async (questId: string) => {
    try {
      await api.post(
        API_ENDPOINTS.QUESTS.APPROVE_COMPLETION.replace(":id", questId),
        {},
      );

      // Refresh quest details to show updated status
      await getQuestById(questId);
    } catch (err: any) {
      console.error("Approve quest completion error:", err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Failed to approve quest completion";
      throw new Error(errorMessage);
    }
  };

  const deleteQuest = async (questId: string) => {
    try {
      await api.delete(API_ENDPOINTS.QUESTS.DELETE.replace(":id", questId));

      // Remove quest from local state
      setQuests((prevQuests) =>
        prevQuests.filter((quest) => quest.id !== questId),
      );
    } catch (err: any) {
      console.error("Delete quest error:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to delete quest";
      throw new Error(errorMessage);
    }
  };

  const value: QuestContextType = {
    quests,
    filters,
    isLoading,
    error,
    selectedQuest,
    fetchQuests,
    getQuestById,
    setFilters,
    applyToQuest,
    saveQuest,
    deleteQuest,
    markQuestComplete,
    approveQuestCompletion,
  };

  return (
    <QuestContext.Provider value={value}>{children}</QuestContext.Provider>
  );
};
