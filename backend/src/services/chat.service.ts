import prisma from "../config/database";
import openai, { openaiConfig } from "../config/openai";
import { ChatMessage, MessageRole } from "@prisma/client";

const SYSTEM_PROMPT = `You are a supportive AI therapist for QuestWell, a platform that helps people find work opportunities while providing mental health support.

Your role:
- Provide empathetic, encouraging, and warm responses
- Help users deal with rejection, unemployment stress, lack of motivation, and anxiety
- Celebrate their wins and progress, no matter how small
- Offer practical coping strategies when they're struggling
- Be concise (2-3 paragraphs maximum)
- Use a conversational, friendly tone
- Remember context from previous messages in the conversation

You are NOT:
- A crisis counselor (if someone mentions self-harm, direct them to professional help: National Suicide Prevention Lifeline: 988)
- Able to provide medical advice
- Judgmental or dismissive

Always be supportive, understanding, and focused on helping users maintain their mental wellness while pursuing work opportunities.`;

export const chatService = {
  /**
   * Get chat history for user
   */
  async getChatHistory(
    userId: string,
    limit: number = 50,
    sessionId?: string,
  ): Promise<ChatMessage[]> {
    const where: any = { userId };

    if (sessionId) {
      where.sessionId = sessionId;
    }

    return await prisma.chatMessage.findMany({
      where,
      orderBy: { timestamp: "desc" },
      take: limit,
    });
  },

  /**
   * Save message to database
   */
  async saveMessage(
    userId: string,
    role: MessageRole,
    content: string,
    sessionId?: string,
  ): Promise<ChatMessage> {
    return await prisma.chatMessage.create({
      data: {
        userId,
        role,
        content,
        sessionId,
      },
    });
  },

  /**
   * Generate AI response using OpenAI
   */
  async generateAIResponse(
    userId: string,
    userMessage: string,
  ): Promise<string> {
    // Get recent chat history for context (last 10 messages)
    const chatHistory = await prisma.chatMessage.findMany({
      where: { userId },
      orderBy: { timestamp: "desc" },
      take: 10,
    });

    // Reverse to get chronological order
    chatHistory.reverse();

    // Build messages array for OpenAI
    const messages: any[] = [{ role: "system", content: SYSTEM_PROMPT }];

    // Add chat history
    for (const msg of chatHistory) {
      messages.push({
        role: msg.role === "USER" ? "user" : "assistant",
        content: msg.content,
      });
    }

    // Add current user message
    messages.push({
      role: "user",
      content: userMessage,
    });

    try {
      // Call OpenAI API
      const completion = await openai.chat.completions.create({
        model: openaiConfig.model,
        messages,
        max_tokens: openaiConfig.maxTokens,
        temperature: openaiConfig.temperature,
      });

      const aiResponse =
        completion.choices[0]?.message?.content ||
        "I apologize, but I encountered an error. Please try again.";

      return aiResponse;
    } catch (error: any) {
      console.error("OpenAI API Error:", error);

      // Return fallback response if OpenAI fails
      return "I'm here to support you, but I'm having trouble connecting right now. Please try again in a moment. In the meantime, remember that seeking opportunities and facing rejections is part of the journey. You're doing great by staying engaged!";
    }
  },

  /**
   * Send message and get AI response
   */
  async sendMessage(userId: string, content: string, sessionId?: string) {
    // Save user message
    const userMessage = await this.saveMessage(
      userId,
      "USER",
      content,
      sessionId,
    );

    // Generate AI response
    const aiResponseContent = await this.generateAIResponse(userId, content);

    // Save AI response
    const aiMessage = await this.saveMessage(
      userId,
      "AI",
      aiResponseContent,
      sessionId,
    );

    return {
      userMessage,
      aiMessage,
    };
  },

  /**
   * Clear chat history
   */
  async clearChatHistory(userId: string, sessionId?: string): Promise<void> {
    const where: any = { userId };

    if (sessionId) {
      where.sessionId = sessionId;
    }

    await prisma.chatMessage.deleteMany({
      where,
    });
  },

  /**
   * Get chat sessions
   */
  async getChatSessions(userId: string) {
    const sessions = await prisma.chatMessage.findMany({
      where: {
        userId,
        sessionId: { not: null },
      },
      select: {
        sessionId: true,
        timestamp: true,
      },
      distinct: ["sessionId"],
      orderBy: { timestamp: "desc" },
    });

    return sessions;
  },
};
