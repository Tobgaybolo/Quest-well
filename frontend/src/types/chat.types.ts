/**
 * Chat Type Definitions
 * Types related to AI therapist chat functionality
 */

export type MessageSender = "user" | "ai";

export type MessageType = "text" | "prompt";

export interface ChatMessage {
  id: string;
  sender: MessageSender;
  content: string;
  timestamp: string;
  type?: MessageType;
}

export interface ChatSession {
  id: string;
  userId: string;
  messages: ChatMessage[];
  startedAt: string;
  lastMessageAt: string;
  isActive: boolean;
}

export interface ChatContext {
  userMood?: "positive" | "neutral" | "negative";
  recentEvents?: string[];
  userName: string;
  userRole: "quest_taker" | "quest_creator";
}

export interface StarterPrompt {
  id: string;
  text: string;
  category: "motivation" | "support" | "celebration" | "guidance";
  icon?: string;
}

export interface SendMessageData {
  content: string;
  sessionId?: string;
}

export interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
  currentSession: ChatSession | null;
}

// Predefined starter prompts
export const STARTER_PROMPTS: StarterPrompt[] = [
  {
    id: "1",
    text: "I'm feeling unmotivated today",
    category: "motivation",
  },
  {
    id: "2",
    text: "I got rejected, feeling down",
    category: "support",
  },
  {
    id: "3",
    text: "Help me stay positive",
    category: "motivation",
  },
  {
    id: "4",
    text: "Celebrate my progress with me",
    category: "celebration",
  },
];
