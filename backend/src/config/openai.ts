import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

export const openaiConfig = {
  model: process.env.OPENAI_MODEL || "gpt-4",
  maxTokens: 500,
  temperature: 0.7,
};

export default openai;
