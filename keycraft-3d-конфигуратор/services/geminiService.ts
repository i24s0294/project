import { GoogleGenAI } from "@google/genai";
import { KeyboardConfig } from "../types";

const apiKey = process.env.API_KEY || '';

export const generateBuildDescription = async (config: KeyboardConfig): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key not found");
    return "Функции ИИ недоступны без API ключа.";
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Я сконфигурировал кастомную механическую клавиатуру со следующими характеристиками:
    - Корпус: ${config.caseOption.name} (${config.caseOption.material})
    - Свитчи: ${config.switchOption.name} (${config.switchOption.type})
    - Клавиши (Alpha): ${config.keycapAlpha.name} (${config.keycapAlpha.profile})
    - Клавиши (Mod): ${config.keycapMod.name} (${config.keycapMod.profile})
    - Кабель: ${config.cableOption.name} (${config.cableOption.type}, ${config.cableOption.connector})

    Пожалуйста, напиши короткое, захватывающее описание этой сборки в стиле "киберпанк" или для "техно-энтузиастов" на РУССКОМ языке.
    Упомяни цветовое сочетание кейкапов (микс ${config.keycapAlpha.name} и ${config.keycapMod.name}) и кастомный кабель.
    Придумай крутое название для сборки (например, "Ночной Сталкер", "Неоновый Дрифт").
    Не больше 100 слов.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Не удалось сгенерировать описание.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "ИИ временно недоступен. Наслаждайтесь вашей сборкой!";
  }
};