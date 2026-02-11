
import { GoogleGenAI, Type } from "@google/genai";
import { CodeAnalysis, SupportedLanguage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A high-level summary of what the code does.",
    },
    lineExplanations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          lineNumber: { type: Type.INTEGER },
          explanation: { type: Type.STRING },
          isImportant: { type: Type.BOOLEAN },
        },
        required: ["lineNumber", "explanation"],
      },
    },
    complexity: {
      type: Type.OBJECT,
      properties: {
        time: { type: Type.STRING },
        space: { type: Type.STRING },
        reasoning: { type: Type.STRING },
      },
      required: ["time", "space", "reasoning"],
    },
    flow: {
      type: Type.OBJECT,
      properties: {
        nodes: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              label: { type: Type.STRING },
              type: { type: Type.STRING },
            },
            required: ["id", "label", "type"],
          },
        },
        edges: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              from: { type: Type.STRING },
              to: { type: Type.STRING },
              label: { type: Type.STRING },
            },
            required: ["from", "to"],
          },
        },
      },
      required: ["nodes", "edges"],
    },
  },
  required: ["summary", "lineExplanations", "complexity", "flow"],
};

export async function analyzeCode(
  code: string, 
  language: SupportedLanguage, 
  isEli10: boolean
): Promise<CodeAnalysis> {
  const prompt = `
    Analyze the following ${language} code and provide a comprehensive breakdown.
    
    Mode: ${isEli10 ? "Explain like I'm 10 (use simple analogies, avoid jargon where possible)" : "Technical Professional"}
    
    Code to analyze:
    \`\`\`${language}
    ${code}
    \`\`\`
    
    Requirements:
    1. A concise summary of the code's purpose.
    2. Line-by-line explanations for every significant line (index starting at 1).
    3. Big O Time and Space complexity estimates with brief reasoning.
    4. A logical flow graph representing the execution order (nodes and edges). 
       Node types: 'start', 'process', 'decision', 'end'.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
        thinkingConfig: { thinkingBudget: 2000 }
      },
    });

    if (!response.text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(response.text) as CodeAnalysis;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
}
