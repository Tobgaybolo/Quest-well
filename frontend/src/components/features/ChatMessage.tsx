/**
 * Chat Message Component
 * Single chat message bubble for AI chat
 */

import React from "react";
import { Bot, User } from "lucide-react";
import { ChatMessage as ChatMessageType } from "@/types/chat.types";
import { formatRelativeTime } from "@/utils/helpers";

interface ChatMessageProps {
  message: ChatMessageType;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isAI = message.sender === "ai";

  return (
    <div
      className={`flex gap-3 ${isAI ? "justify-start" : "justify-end"} mb-4`}
    >
      {/* AI Avatar */}
      {isAI && (
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
            <Bot size={20} className="text-white" />
          </div>
        </div>
      )}

      {/* Message Content */}
      <div className={`max-w-[70%] ${isAI ? "order-2" : "order-1"}`}>
        <div
          className={`
            px-4 py-3 rounded-2xl
            ${
              isAI
                ? "bg-purple-50 text-gray-900 rounded-tl-none"
                : "bg-gradient-primary text-white rounded-tr-none"
            }
          `}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        </div>
        <p
          className={`text-xs text-gray-500 mt-1 ${isAI ? "text-left" : "text-right"}`}
        >
          {formatRelativeTime(message.timestamp)}
        </p>
      </div>

      {/* User Avatar */}
      {!isAI && (
        <div className="flex-shrink-0 order-2">
          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
            <User size={20} className="text-gray-600" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
