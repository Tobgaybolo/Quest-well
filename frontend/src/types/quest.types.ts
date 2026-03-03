/**
 * Quest Type Definitions
 * Types related to quests, applications, and quest management
 */

import { SkillLevel, QuestStatus } from "./common.types";

export type QuestCategory =
  | "Design"
  | "Writing"
  | "Data Entry"
  | "Marketing"
  | "Development"
  | "Translation"
  | "Other";

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: QuestCategory;
  difficulty: SkillLevel;
  payment: number;
  deadline: string;
  status: QuestStatus;

  // Creator info
  creatorId: string;
  creatorName: string;
  creatorPicture?: string;
  creatorRating: number;

  // Requirements
  requirements: string[];
  skillsNeeded: string[];
  numberOfPeopleNeeded: number;

  // Metadata
  postedDate: string;
  applicants: number;
  viewCount: number;
  isSaved?: boolean;
  hasApplied?: boolean;
}

export interface QuestDetail extends Quest {
  fullDescription: string;
  similarQuests?: Quest[];
  applications?: Application[];
}

export interface CreateQuestData {
  title: string;
  description: string;
  category: QuestCategory;
  difficulty: SkillLevel;
  payment: number;
  deadline: string;
  requirements: string[];
  skillsNeeded: string[];
  numberOfPeopleNeeded: number;
  isDraft?: boolean;
}

export interface UpdateQuestData extends Partial<CreateQuestData> {
  id: string;
  status?: QuestStatus;
}

export interface Application {
  id: string;
  questId: string;
  applicantId: string;
  applicantName: string;
  applicantPicture?: string;
  applicantRating: number;
  coverLetter: string;
  proposedTimeline: string;
  status: "pending" | "accepted" | "rejected";
  appliedDate: string;
}

export interface QuestFilters {
  search?: string;
  category?: QuestCategory | "all";
  difficulty?: SkillLevel | "all";
  sortBy?: "newest" | "highest_pay" | "deadline";
  minPayment?: number;
  maxPayment?: number;
}

export interface SavedQuest {
  questId: string;
  savedDate: string;
}

export interface QuestContextState {
  quests: Quest[];
  filters: QuestFilters;
  isLoading: boolean;
  error: string | null;
  selectedQuest: QuestDetail | null;
}
