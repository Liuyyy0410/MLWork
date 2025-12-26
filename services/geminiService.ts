
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIInsights = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.8,
        maxOutputTokens: 500
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini AI error:", error);
    return "无法获取AI建议，请稍后重试。";
  }
};
