import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize the API client
// Using the provided API key for this prototype
const apiKey = process.env.API_KEY || 'AIzaSyBA3BkA7mwSxbAZIlaYb3klksp8Gyz0Wq8'; 

const ai = new GoogleGenAI({ apiKey });

export const generateCareerAdvice = async (
  userMessage: string,
  userContext: string
): Promise<string> => {
  if (!apiKey) {
    return "I'm currently in demo mode. Please configure a Gemini API Key to enable live AI career coaching.";
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: `User Context: ${userContext}\n\nUser Question: ${userMessage}`,
      config: {
        systemInstruction: "You are an expert Career Coach and Education Advisor on the 'Masarak' platform. Your goal is to help students bridge the gap between their current skills and job market demands. Be encouraging, concise, and provide actionable advice based on their profile context.",
      },
    });

    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the career database right now. Please try again later.";
  }
};