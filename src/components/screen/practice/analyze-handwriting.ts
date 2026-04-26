'use server';

import 'server-only';
import { GoogleGenAI } from '@google/genai';
import { getEnv } from 'waku/server';

import type { Feedback } from './feedback';

const ai = new GoogleGenAI({ apiKey: getEnv('GEMINI_API_KEY')! });

export async function analyzeHandwriting(
    { char, base64Image, language }: { char: string; base64Image: string; language: string }
): Promise<Feedback> {
  const model = 'gemini-3-flash-preview';
  
  const prompt = `
    You are a professional calligraphy and language teacher. 
    Analyze this handwriting of the character "${char}" in ${language}.
    Specifically, evaluate:
    1. Accuracy of the shape.
    2. Stroke fluidity.
    3. Visual balance.

    Provide your feedback in a JSON format:
    {
        "score": number (0-100),
        "accuracy": "Brief comment on shape accuracy",
        "strokes": "Brief comment on stroke quality/order",
        "balance": "Brief comment on balance/proportion",
        "overall": "A word of encouragement"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: "image/png",
                data: base64Image.split(",")[1]!,
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini Analysis Error:", error);

    return {
      score: 0,
      accuracy: "Could not analyze character",
      strokes: "Error connecting to AI",
      balance: "N/A",
      overall: "Please try again later.",
    };
  }
}
