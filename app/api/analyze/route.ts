import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

// Claude 클라이언트를 지연 초기화 (빌드 시 환경변수 없어도 동작)
function getAnthropicClient(): Anthropic | null {
  if (process.env.ANTHROPIC_API_KEY) {
    return new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
  }
  return null;
}

interface AnalysisResult {
  riskLevel: "safe" | "suspicious" | "dangerous";
  riskScore: number;
  indicators: string[];
  recommendation: string;
  explanation: string;
}

// 피싱 패턴 키워드
const PHISHING_KEYWORDS = [
  "계좌 정지", "긴급", "즉시", "클릭", "확인 필요",
  "보안 강화", "개인정보", "인증", "당첨", "환급",
  "해외 결제", "미납", "체납", "압류", "검찰", "경찰",
  "금융감독원", "국세청", "법원", "출석", "소송",
];

// 가짜 도메인 패턴
const FAKE_DOMAIN_PATTERNS = [
  /\.(xyz|top|click|info|online|site|tk|ml|ga|cf|gq)$/i,
  /kb[-_]?bank|kook[-_]?min|shin[-_]?han|hana[-_]?bank|woori[-_]?bank/i,
  /naver[-_.]?com|kakao[-_.]?talk|samsung/i,
  /gov[-_.]?kr|police/i,
];

// URL 추출
function extractUrls(text: string): string[] {
  const urlRegex = /(https?:\/\/[^\s]+)|(www\.[^\s]+)|([a-zA-Z0-9-]+\.[a-zA-Z]{2,}[^\s]*)/gi;
  return text.match(urlRegex) || [];
}

// 기본 휴리스틱 분석
function basicAnalysis(text: string): { score: number; indicators: string[] } {
  let score = 0;
  const indicators: string[] = [];

  // 키워드 검사
  for (const keyword of PHISHING_KEYWORDS) {
    if (text.includes(keyword)) {
      score += 10;
      indicators.push(`위험 키워드 감지: "${keyword}"`);
    }
  }

  // URL 검사
  const urls = extractUrls(text);
  for (const url of urls) {
    for (const pattern of FAKE_DOMAIN_PATTERNS) {
      if (pattern.test(url)) {
        score += 30;
        indicators.push(`의심스러운 도메인: ${url}`);
        break;
      }
    }
  }

  // 긴급성 강조 패턴
  if (/[!]{2,}|긴급|즉시|지금 바로|24시간 내/i.test(text)) {
    score += 15;
    indicators.push("긴급성을 강조하는 문구 감지");
  }

  // 개인정보 요구 패턴
  if (/주민.*번호|계좌.*번호|비밀번호|카드.*번호|CVV|인증.*번호/i.test(text)) {
    score += 25;
    indicators.push("개인정보/금융정보 요구 패턴");
  }

  // 단축 URL
  if (/bit\.ly|tinyurl|goo\.gl|t\.co|is\.gd/i.test(text)) {
    score += 20;
    indicators.push("단축 URL 사용 (실제 주소 숨김)");
  }

  return { score: Math.min(score, 100), indicators };
}

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { error: "분석할 텍스트가 필요합니다" },
        { status: 400 }
      );
    }

    // 기본 휴리스틱 분석
    const basicResult = basicAnalysis(text);

    // Claude API가 설정되어 있으면 AI 분석 수행
    const anthropic = getAnthropicClient();
    if (anthropic) {
      try {
        const message = await anthropic.messages.create({
          model: "claude-sonnet-4-20250514",
          max_tokens: 500,
          messages: [
            {
              role: "user",
              content: `당신은 한국어 피싱/스캠 메시지 분석 전문가입니다.
사용자가 제공하는 문자 메시지나 URL을 분석하여 피싱 위험도를 평가합니다.

반드시 다음 JSON 형식으로만 응답하세요 (다른 텍스트 없이 JSON만):
{
  "riskLevel": "safe" | "suspicious" | "dangerous",
  "riskScore": 0-100,
  "indicators": ["발견된 위험 요소들"],
  "recommendation": "권장 조치",
  "explanation": "고령층이 이해하기 쉬운 설명"
}

분석 기준:
- safe (0-30): 정상적인 메시지
- suspicious (31-60): 의심스러운 요소가 있음
- dangerous (61-100): 피싱/스캠 가능성 높음

특히 다음을 주의깊게 확인하세요:
1. 가짜 은행/기관 도메인 (예: kb-check.xyz)
2. 개인정보/금융정보 요구
3. 긴급성을 강조하는 문구
4. 공공기관 사칭 패턴
5. 비정상적인 URL 패턴

다음 메시지를 분석해주세요:

${text}`,
            },
          ],
        });

        const aiResponse = message.content[0];
        if (aiResponse.type === "text") {
          try {
            // JSON 부분만 추출
            const jsonMatch = aiResponse.text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
              const result = JSON.parse(jsonMatch[0]) as AnalysisResult;
              // AI 결과와 휴리스틱 결과 통합
              const combinedIndicators = [
                ...new Set([...result.indicators, ...basicResult.indicators]),
              ];
              const combinedScore = Math.max(result.riskScore, basicResult.score);

              return NextResponse.json({
                ...result,
                riskScore: combinedScore,
                indicators: combinedIndicators,
                riskLevel:
                  combinedScore > 60
                    ? "dangerous"
                    : combinedScore > 30
                    ? "suspicious"
                    : "safe",
              });
            }
          } catch {
            // JSON 파싱 실패 시 기본 분석 결과 사용
          }
        }
      } catch (aiError) {
        console.error("AI 분석 오류:", aiError);
        // AI 실패 시 휴리스틱 분석 결과 사용
      }
    }

    // AI 없이 휴리스틱 분석 결과만 반환
    const result: AnalysisResult = {
      riskLevel:
        basicResult.score > 60
          ? "dangerous"
          : basicResult.score > 30
          ? "suspicious"
          : "safe",
      riskScore: basicResult.score,
      indicators:
        basicResult.indicators.length > 0
          ? basicResult.indicators
          : ["특별한 위험 요소가 발견되지 않았습니다"],
      recommendation:
        basicResult.score > 60
          ? "이 문자는 피싱일 가능성이 매우 높습니다. 절대 링크를 클릭하지 마시고, 바로 삭제하세요."
          : basicResult.score > 30
          ? "의심스러운 요소가 있습니다. 링크를 클릭하기 전에 가족에게 먼저 확인해보세요."
          : "특별한 위험 요소가 발견되지 않았습니다. 하지만 개인정보 입력은 항상 주의하세요.",
      explanation:
        basicResult.score > 60
          ? "실제 은행이나 공공기관은 문자로 개인정보나 돈을 요구하지 않습니다. 이런 문자를 받으면 직접 해당 기관에 전화해서 확인하세요."
          : basicResult.score > 30
          ? "이 문자에 일부 의심스러운 내용이 있습니다. 확실하지 않으면 가족이나 해당 기관에 직접 확인해보세요."
          : "이 문자는 안전해 보입니다. 그래도 모르는 링크는 함부로 클릭하지 않는 것이 좋습니다.",
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("분석 오류:", error);
    return NextResponse.json(
      { error: "분석 중 오류가 발생했습니다" },
      { status: 500 }
    );
  }
}
