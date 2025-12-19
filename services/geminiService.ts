
import { GoogleGenAI, Type } from "@google/genai";
import { TreeConfig } from "../types";

export const generateTreeTheme = async (prompt: string): Promise<Partial<TreeConfig>> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are the AI Ambassador for St George’s Cathedral. 
      The goal is to inspire donors for the "Chancel Organ Fundraising Appeal". 
      Generate a dignified, sacred, and visually stunning Christmas tree theme based on this mood: "${prompt}".
      The theme MUST stick to the primary palette of Deep Emerald and Gold. 
      Your descriptions should evoke feelings of music, sacred tradition, and community heritage.
      
      Return JSON only.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            themeName: { type: Type.STRING },
            aiDescription: { type: Type.STRING },
            lightIntensity: { type: Type.NUMBER, description: "Value between 1.0 and 3.0" },
            bloomIntensity: { type: Type.NUMBER, description: "Value between 1.0 and 2.5" },
            rotationSpeed: { type: Type.NUMBER, description: "Value between 0.1 and 1.0" },
            ornamentColor: { type: Type.STRING, description: "Hex code starting with #" }
          },
          required: ["themeName", "aiDescription", "lightIntensity", "bloomIntensity", "rotationSpeed", "ornamentColor"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Gemini Error:", error);
    return {};
  }
};
