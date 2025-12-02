import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key not found");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeSkinConcern = async (concern: string, age: string, skinType: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "API Key 설정이 필요합니다.";

  const prompt = `
    당신은 'Lumière(루미에르)'라는 고급 화장품 브랜드의 수석 피부과 전문의이자 AI 상담사입니다.
    고객의 정보를 바탕으로 친절하고 전문적인 피부 관리 조언을 해주세요.

    [고객 정보]
    - 나이대: ${age}
    - 피부 타입: ${skinType}
    - 주요 고민: ${concern}

    [요청 사항]
    1. 고객의 고민에 공감하는 따뜻한 인사로 시작하세요.
    2. 해당 피부 고민이 발생하는 원인을 간단히 설명하세요 (전문적이지만 이해하기 쉽게).
    3. 3단계 루틴(세안 - 보습/영양 - 보호)을 제안하세요.
    4. 루미에르의 브랜드 철학(자연주의, 과학적 배합)을 은연중에 녹여내세요.
    5. 한국어로 답변하고, 마크다운 형식을 사용하여 가독성을 높이세요 (볼드체, 리스트 등 사용).
    6. 답변은 500자 이내로 요약해주세요.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "죄송합니다. 현재 분석 서비스를 이용할 수 없습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "죄송합니다. 일시적인 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
  }
};