import { GoogleGenAI } from "@google/genai";
import { CBTContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDeepDive = async (content: CBTContent): Promise<string> => {
  try {
    const prompt = `
      Você é um terapeuta TCC (Terapia Cognitivo-Comportamental) clínico e compassivo.
      O usuário está buscando este insight específico: "${content.text}"
      A base clínica é: ${content.source}.

      Por favor, forneça uma explicação "Deep Dive" (Aprofundada):
      1. Explique a psicologia por trás desse conceito em 2 frases simples.
      2. Forneça um micro-passo acionável (menos de 2 minutos) que o usuário pode fazer agora.

      Mantenha o tom calmo, minimalista e autoritário, mas gentil. Responda sempre em Português do Brasil.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Não foi possível carregar a análise. Reflita sobre o insight silenciosamente.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Conecte-se à internet para desbloquear a análise profunda.";
  }
};