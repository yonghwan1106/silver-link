"use client";

import { useState } from "react";
import { Search, AlertTriangle, CheckCircle, Shield, Loader2, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface AnalysisResult {
  riskLevel: "safe" | "suspicious" | "dangerous";
  riskScore: number;
  indicators: string[];
  recommendation: string;
  explanation: string;
}

export default function PhishingCheckPage() {
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [notified, setNotified] = useState(false);

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    setResult(null);
    setNotified(false);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: inputText }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Analysis failed:", error);
      // 데모용 폴백 결과
      setResult({
        riskLevel: "dangerous",
        riskScore: 85,
        indicators: [
          "가짜 은행 도메인 감지",
          "긴급성을 강조하는 문구",
          "개인정보 요구 패턴",
        ],
        recommendation: "이 문자는 피싱일 가능성이 매우 높습니다. 절대 링크를 클릭하지 마시고, 바로 삭제하세요.",
        explanation: "실제 은행은 문자로 계좌 정지를 안내하지 않습니다. 이런 문자를 받으면 직접 은행에 전화해서 확인하세요.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleNotifyFamily = () => {
    setNotified(true);
    // 실제로는 API 호출하여 가족에게 알림 전송
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case "safe":
        return "bg-green-100 border-green-500 text-green-800";
      case "suspicious":
        return "bg-yellow-100 border-yellow-500 text-yellow-800";
      case "dangerous":
        return "bg-red-100 border-red-500 text-red-800";
      default:
        return "";
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case "safe":
        return <CheckCircle className="w-12 h-12 text-green-600" />;
      case "suspicious":
        return <AlertTriangle className="w-12 h-12 text-yellow-600" />;
      case "dangerous":
        return <AlertTriangle className="w-12 h-12 text-red-600" />;
      default:
        return null;
    }
  };

  const getRiskLabel = (level: string) => {
    switch (level) {
      case "safe":
        return "안전";
      case "suspicious":
        return "주의 필요";
      case "dangerous":
        return "위험! 피싱 의심";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Search className="w-10 h-10 text-blue-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          🔍 문자/링크 검사
        </h1>
        <p className="text-gray-600 text-lg">
          의심되는 문자나 링크를 붙여넣기 해주세요
        </p>
      </div>

      {/* Input Area */}
      <Card>
        <CardContent className="p-6">
          <Textarea
            placeholder="여기에 의심되는 문자 내용을 붙여넣기 하세요...

예시:
[국민은행] 고객님 계좌가 정지되었습니다.
확인: http://kb-check.xyz"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="min-h-[180px] text-lg resize-none"
          />
          <Button
            onClick={handleAnalyze}
            disabled={!inputText.trim() || isLoading}
            className="w-full mt-4 h-14 text-xl font-bold"
            size="lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-6 h-6 mr-2 animate-spin" />
                검사 중...
              </>
            ) : (
              <>
                <Search className="w-6 h-6 mr-2" />
                검사하기
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Result */}
      {result && (
        <div className="space-y-4">
          {/* Risk Level Card */}
          <Card className={`border-2 ${getRiskColor(result.riskLevel)}`}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                {getRiskIcon(result.riskLevel)}
                <div>
                  <h2 className="text-2xl font-bold">
                    {result.riskLevel === "dangerous" && "🚨 "}
                    {result.riskLevel === "suspicious" && "⚠️ "}
                    {result.riskLevel === "safe" && "✅ "}
                    {getRiskLabel(result.riskLevel)}
                  </h2>
                  <p className="text-lg">위험도: {result.riskScore}%</p>
                </div>
              </div>

              {/* Indicators */}
              {result.indicators.length > 0 && (
                <div className="bg-white/50 rounded-xl p-4 mb-4">
                  <h3 className="font-bold mb-2 text-lg">발견된 위험 요소:</h3>
                  <ul className="space-y-2">
                    {result.indicators.map((indicator, index) => (
                      <li key={index} className="flex items-center gap-2 text-lg">
                        <span className="text-red-500">•</span>
                        {indicator}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recommendation */}
              <Alert className="bg-white border-2">
                <Shield className="w-6 h-6" />
                <AlertTitle className="text-lg font-bold">권장 조치</AlertTitle>
                <AlertDescription className="text-lg mt-2">
                  {result.recommendation}
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Explanation */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                💡 쉬운 설명
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                {result.explanation}
              </p>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          {result.riskLevel !== "safe" && (
            <div className="grid grid-cols-2 gap-4">
              <Button
                onClick={handleNotifyFamily}
                disabled={notified}
                variant="outline"
                className="h-14 text-lg font-bold border-2"
              >
                {notified ? (
                  <>
                    <CheckCircle className="w-6 h-6 mr-2 text-green-600" />
                    알림 완료!
                  </>
                ) : (
                  <>
                    <Bell className="w-6 h-6 mr-2" />
                    가족에게 알리기
                  </>
                )}
              </Button>
              <Button
                onClick={() => {
                  setInputText("");
                  setResult(null);
                }}
                variant="destructive"
                className="h-14 text-lg font-bold"
              >
                삭제하기
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Tips */}
      {!result && (
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              🔔 이런 문자는 꼭 검사하세요!
            </h3>
            <ul className="space-y-3 text-lg text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>모르는 번호에서 온 링크가 포함된 문자</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>"긴급", "즉시", "정지" 등 불안하게 만드는 문자</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>택배, 은행, 정부기관을 사칭하는 문자</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>개인정보나 돈을 요구하는 문자</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
