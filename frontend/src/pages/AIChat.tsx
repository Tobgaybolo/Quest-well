/**
 * AI Chat Page
 * 24/7 AI Therapist chat for emotional support
 */

import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles } from "lucide-react";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import ChatMessage from "@/components/features/ChatMessage";
import {
  ChatMessage as ChatMessageType,
  STARTER_PROMPTS,
} from "@/types/chat.types";
import { generateId } from "@/utils/helpers";
import { api } from "@/utils/api";
import { API_ENDPOINTS } from "@/utils/constants";

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessageType[]>([
    {
      id: generateId(),
      sender: "ai",
      content:
        "Hello! I'm your AI companion here at QuestWell. I'm here to support you on your journey - whether you need motivation, someone to talk to, or help staying positive. How are you feeling today?",
      timestamp: new Date().toISOString(),
      type: "text",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage: ChatMessageType = {
      id: generateId(),
      sender: "user",
      content: inputMessage,
      timestamp: new Date().toISOString(),
      type: "text",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    try {
      // Call real AI API
      const response = await api.post<{
        success: boolean;
        data: {
          userMessage: any;
          aiMessage: any;
        };
      }>(API_ENDPOINTS.CHAT.SEND, {
        content: inputMessage,
      });

      // Add AI response
      const aiResponse: ChatMessageType = {
        id: response.data.aiMessage.id || generateId(),
        sender: "ai",
        content: response.data.aiMessage.content,
        timestamp:
          response.data.aiMessage.timestamp || new Date().toISOString(),
        type: "text",
      };

      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      console.error("Failed to send message:", error);

      // Fallback error message
      const errorResponse: ChatMessageType = {
        id: generateId(),
        sender: "ai",
        content:
          "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date().toISOString(),
        type: "text",
      };

      setMessages((prev) => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handlePromptClick = (promptText: string) => {
    setInputMessage(promptText);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-pink-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Card padding="medium" className="mb-6 bg-gradient-primary text-white">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <Sparkles size={32} />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-1">Your AI Companion</h1>
              <p className="text-white text-opacity-90">
                Here to support you 24/7 • Always Available
              </p>
            </div>
          </div>
        </Card>

        {/* Starter Prompts */}
        {messages.length <= 1 && (
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-3">Quick starts:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt.id}
                  onClick={() => handlePromptClick(prompt.text)}
                  className="p-4 bg-white rounded-lg border border-gray-200 hover:border-primary-600 hover:shadow-md transition-all text-left"
                >
                  <p className="text-sm text-gray-900">{prompt.text}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat Messages */}
        <Card padding="large" className="mb-6">
          <div
            className="overflow-y-auto pr-4"
            style={{ minHeight: "500px", maxHeight: "500px" }}
          >
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-gray-500 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                  <Sparkles size={20} className="text-white animate-pulse" />
                </div>
                <div className="flex gap-1">
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0s" }}
                  />
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </Card>

        {/* Input Area */}
        <Card padding="medium">
          <div className="flex gap-3">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type your message... (Press Enter to send)"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              rows={3}
            />
            <Button
              variant="primary"
              size="large"
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
            >
              <Send size={20} />
            </Button>
          </div>
        </Card>

        {/* Info */}
        <p className="text-center text-sm text-gray-500 mt-4">
          Your conversations are private. The AI is here to listen and support
          you.
        </p>
      </div>
    </div>
  );
};

export default AIChat;
