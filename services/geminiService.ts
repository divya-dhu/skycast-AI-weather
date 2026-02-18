
import { GoogleGenAI, Type } from "@google/genai";
import { WeatherData } from "../types";

export const fetchWeatherInfo = async (location: string): Promise<WeatherData> => {
  // Initialize AI client inside the function to ensure fresh session/key usage
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Retrieve current and historical weather data for: ${location}.
    Output strictly in JSON format including:
    - current: {temp (C), condition, humidity, windSpeed, feelsLike, uvIndex, visibility, pressure}
    - forecast: 5-day array of {day, temp, condition}
    - history: 3-day array of {date, avgTemp, maxTemp, minTemp}
    - aiInsights: brief 1-sentence analysis
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction: "You are a concise meteorology data engine. Your only goal is to return a valid JSON object. Do not include reasoning or conversational text in your response. Use Google Search grounding to ensure real-time accuracy.",
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      maxOutputTokens: 2048, // Prevent candidate length errors
      thinkingConfig: { thinkingBudget: 0 }, // Disable thinking for structured output tasks
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          location: { type: Type.STRING },
          current: {
            type: Type.OBJECT,
            properties: {
              temp: { type: Type.NUMBER },
              condition: { type: Type.STRING },
              humidity: { type: Type.NUMBER },
              windSpeed: { type: Type.NUMBER },
              feelsLike: { type: Type.NUMBER },
              uvIndex: { type: Type.NUMBER },
              visibility: { type: Type.STRING },
              pressure: { type: Type.STRING }
            },
            required: ["temp", "condition", "humidity", "windSpeed", "feelsLike", "uvIndex", "visibility", "pressure"]
          },
          forecast: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.STRING },
                temp: { type: Type.NUMBER },
                condition: { type: Type.STRING }
              },
              required: ["day", "temp", "condition"]
            }
          },
          history: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                date: { type: Type.STRING },
                avgTemp: { type: Type.NUMBER },
                maxTemp: { type: Type.NUMBER },
                minTemp: { type: Type.NUMBER }
              },
              required: ["date", "avgTemp", "maxTemp", "minTemp"]
            }
          },
          aiInsights: { type: Type.STRING }
        },
        required: ["location", "current", "forecast", "history", "aiInsights"]
      }
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Received an empty response from the weather assistant.");
  }

  try {
    const data = JSON.parse(text.trim());
    
    // Extract search citations from grounding metadata
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = chunks
      .filter((c: any) => c.web)
      .map((c: any) => ({ 
        title: c.web.title || "Weather Source", 
        uri: c.web.uri 
      }))
      .filter((v: any, i: number, a: any[]) => a.findIndex(t => t.uri === v.uri) === i) // Filter duplicates
      .slice(0, 5); // Limit sources for UI clarity

    return { ...data, sources };
  } catch (err) {
    console.error("AI Response Parsing Error:", text);
    throw new Error("Could not parse weather information. Please try a different location.");
  }
};
