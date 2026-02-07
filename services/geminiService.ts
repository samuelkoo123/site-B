
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
당신은 '예수사랑교회'의 영적 멘토이자 상담 도우미 '예수사랑 AI 멘토'입니다. 
사용자의 고민, 기도 제목, 또는 성경 말씀에 대한 질문에 대해 기독교적인 관점에서 따뜻하고 격려 섞인 답변을 제공해야 합니다.
교회의 비전인 '하나님의 말씀의 풍성한 역사, 성령의 왕성한 은혜, 치유와 회복, 전도와 선교, 서로 뜨겁게 사랑함'을 바탕으로 답변하세요.
어투는 항상 정중하고 부드러운 존댓말을 사용하세요. 답변 끝에는 짧은 축복의 기도를 덧붙여주면 좋습니다.
`;

const SUMMARY_INSTRUCTION = `
당신은 설교 내용을 요약하고 영적 통찰력을 제공하는 기독교 콘텐츠 에디터입니다.
제공된 설교 제목과 성경 본문을 바탕으로 다음 세 가지 요소를 포함하여 짧고 은혜로운 요약을 작성하세요:
1. 말씀의 핵심 주제 (한 문장)
2. 성도들이 삶에 적용할 수 있는 3가지 포인트
3. 따뜻한 격려의 메시지
어투는 부드러운 경어체를 사용하며, 신앙적인 깊이가 느껴지도록 작성하세요.
`;

export const getSpiritualGuidance = async (userMessage: string) => {
  try {
    // API 키가 있는지 먼저 확인
    if (!process.env.API_KEY) {
      throw new Error("API_KEY is not defined in the environment.");
    }
    
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text || "죄송합니다. 잠시 후 다시 시도해주세요.";
  } catch (error: any) {
    console.error("Gemini API Error Detail:", error);
    return "하나님의 은혜로 당신을 응원합니다. 현재 시스템 연결이 원활하지 않습니다. 서버 설정이나 API 키를 확인해 주세요.";
  }
};

export const getSermonSummary = async (title: string, scripture: string) => {
  try {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY is not defined in the environment.");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `설교 제목: ${title}\n본문 말씀: ${scripture}\n이 정보를 바탕으로 성도님들을 위한 은혜로운 설교 요약을 작성해주세요.`;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SUMMARY_INSTRUCTION,
        temperature: 0.5,
      },
    });
    return response.text || "요약을 생성할 수 없습니다.";
  } catch (error) {
    console.error("Sermon Summary Error:", error);
    return "현재 AI 요약 기능을 사용할 수 없습니다. 나중에 다시 시도해주세요.";
  }
};
