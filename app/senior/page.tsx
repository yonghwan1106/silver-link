"use client";

import Link from "next/link";
import { Search, Gamepad2, Users, Star, Coins } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function SeniorHomePage() {
  // Mock data - 실제로는 상태 관리나 API에서 가져옴
  const userName = "홍길동";
  const securityScore = 85;
  const points = 1250;
  const todayQuizCompleted = 2;
  const todayQuizTotal = 3;
  const connectedFamily = 2;

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          안녕하세요, {userName}님! 👋
        </h1>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg text-gray-700">오늘의 보안 점수:</span>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-6 h-6 ${
                  star <= Math.round(securityScore / 20)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
        <Progress value={securityScore} className="h-3" />
        <p className="text-gray-600 mt-2 text-base">
          보안 점수 {securityScore}점 - 아주 잘하고 계세요!
        </p>
      </div>

      {/* Main Actions */}
      <div className="space-y-4">
        {/* Phishing Check */}
        <Link href="/senior/check">
          <Card className="cursor-pointer transition-all hover:shadow-lg hover:scale-[1.01] border-2 border-blue-200 bg-blue-50">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 p-4 rounded-2xl">
                  <Search className="w-10 h-10 text-white" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900 mb-1">
                    🔍 문자/링크 검사하기
                  </h2>
                  <p className="text-gray-600 text-lg">
                    의심되는 문자가 있으면 여기서 확인하세요
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Quiz Game */}
        <Link href="/senior/quiz">
          <Card className="cursor-pointer transition-all hover:shadow-lg hover:scale-[1.01] border-2 border-yellow-200 bg-yellow-50">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-yellow-500 p-4 rounded-2xl">
                  <Gamepad2 className="w-10 h-10 text-white" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900 mb-1">
                    🎮 오늘의 보안 퀴즈
                  </h2>
                  <p className="text-gray-600 text-lg">
                    {todayQuizCompleted}/{todayQuizTotal} 완료 - 퀴즈 풀고 포인트 받기!
                  </p>
                  <Progress
                    value={(todayQuizCompleted / todayQuizTotal) * 100}
                    className="h-2 mt-2"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Family Connection */}
        <Card className="border-2 border-green-200 bg-green-50">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-green-600 p-4 rounded-2xl">
                <Users className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900 mb-1">
                  👨‍👩‍👧 우리 가족
                </h2>
                <p className="text-gray-600 text-lg">
                  연결된 가족: {connectedFamily}명
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Points Display */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg opacity-90">내 포인트</p>
            <p className="text-3xl font-bold">{points.toLocaleString()}P</p>
          </div>
          <div className="bg-white/20 p-4 rounded-2xl">
            <Coins className="w-10 h-10" />
          </div>
        </div>
        <p className="text-base mt-3 opacity-80">
          퀴즈를 풀면 포인트가 쌓여요! 🎉
        </p>
      </div>

      {/* Tips Section */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <h3 className="text-xl font-bold text-gray-900 mb-4">💡 오늘의 보안 팁</h3>
        <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-xl">
          <p className="text-gray-800 text-lg leading-relaxed">
            <strong>검찰, 경찰, 금융감독원</strong>은 절대로 전화로 개인정보나
            돈을 요구하지 않습니다. 이런 전화가 오면 바로 끊으세요!
          </p>
        </div>
      </div>
    </div>
  );
}
