"use client";

import Link from "next/link";
import { Shield, Users, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      {/* Header */}
      <header className="pt-12 pb-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-blue-600 p-4 rounded-full">
            <Shield className="w-12 h-12 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">실버 링크</h1>
        <p className="text-xl text-gray-600">가족과 함께하는 보안 지킴이</p>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <p className="text-center text-gray-700 mb-12 text-lg">
          피싱·스캠으로부터 소중한 가족을 지켜주세요
        </p>

        {/* Mode Selection */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Senior Mode */}
          <Link href="/senior">
            <Card className="h-full cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border-2 border-transparent hover:border-blue-500">
              <CardContent className="p-8 text-center">
                <div className="bg-orange-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-6xl">👴</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  시니어 모드
                </h2>
                <p className="text-gray-600 text-lg mb-4">부모님용</p>
                <ul className="text-left text-gray-700 space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>큰 글씨로 편하게</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>의심 문자 검사</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>재미있는 보안 퀴즈</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </Link>

          {/* Guardian Mode */}
          <Link href="/guardian">
            <Card className="h-full cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border-2 border-transparent hover:border-green-500">
              <CardContent className="p-8 text-center">
                <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-12 h-12 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  보호자 모드
                </h2>
                <p className="text-gray-600 text-lg mb-4">자녀용</p>
                <ul className="text-left text-gray-700 space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>부모님 보안 현황</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>실시간 위험 알림</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>포인트 선물하기</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Features */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-xl font-bold text-center text-gray-900 mb-6">
            실버 링크의 특별한 기능
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">🔍</span>
              </div>
              <h4 className="font-semibold mb-2">AI 피싱 분석</h4>
              <p className="text-gray-600 text-sm">
                의심스러운 문자나 링크를 AI가 분석하여 위험도를 알려드립니다
              </p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">🎮</span>
              </div>
              <h4 className="font-semibold mb-2">보안 퀴즈 게임</h4>
              <p className="text-gray-600 text-sm">
                재미있는 퀴즈를 풀며 피싱 예방법을 배우고 포인트도 받으세요
              </p>
            </div>
            <div className="text-center">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="w-8 h-8 text-pink-500" />
              </div>
              <h4 className="font-semibold mb-2">가족 연결</h4>
              <p className="text-gray-600 text-sm">
                위험 상황 시 자녀에게 즉시 알림이 가서 빠르게 도움받을 수 있어요
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 text-sm">
        <p>피싱·스캠 예방을 위한 서비스 개발 경진대회 출품작</p>
        <p className="mt-1">주최: 데이터유니버스 | 후원: 경찰청 | 운영: 데이콘</p>
      </footer>
    </div>
  );
}
