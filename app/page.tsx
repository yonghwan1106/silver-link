"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#faf8f5] overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Mesh */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-[#1e3a5f]/5 to-transparent blur-3xl" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] rounded-full bg-gradient-to-tl from-[#ff6b6b]/8 to-transparent blur-3xl" />
          <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] rounded-full bg-gradient-to-br from-[#ffd93d]/10 to-transparent blur-3xl" />
        </div>

        {/* Floating Particles */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1" fill="#1e3a5f" opacity="0.07" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Connection Lines Animation */}
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,100 Q400,50 800,100 T1600,100"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            fill="none"
            className="animate-wave"
          />
          <path
            d="M0,200 Q400,150 800,200 T1600,200"
            stroke="url(#lineGradient)"
            strokeWidth="1.5"
            fill="none"
            className="animate-wave-slow"
          />
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1e3a5f" />
              <stop offset="50%" stopColor="#ff6b6b" />
              <stop offset="100%" stopColor="#ffd93d" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className={`flex justify-between items-center px-8 py-6 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] flex items-center justify-center shadow-lg shadow-[#1e3a5f]/20">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#ff6b6b] rounded-full animate-pulse" />
            </div>
            <span className="text-xl font-bold text-[#1e3a5f] tracking-tight">실버링크</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#1e3a5f]/60">
            <span className="hidden sm:inline">경찰청 후원</span>
            <div className="w-1 h-1 rounded-full bg-[#1e3a5f]/30 hidden sm:block" />
            <span className="px-3 py-1.5 rounded-full bg-[#1e3a5f]/5 text-[#1e3a5f]/70 text-xs font-medium">
              Beta
            </span>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="px-8 pt-8 pb-16 max-w-6xl mx-auto">
          <div className={`text-center mb-16 transition-all duration-1000 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#ffd93d]/20 to-[#ff6b6b]/20 border border-[#ffd93d]/30 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff6b6b] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff6b6b]"></span>
              </span>
              <span className="text-sm font-medium text-[#1e3a5f]">AI 기반 피싱 탐지 시스템</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1e3a5f] mb-6 leading-tight tracking-tight">
              <span className="block">가족을 피싱으로부터</span>
              <span className="block mt-2">
                <span className="relative inline-block">
                  <span className="relative z-10">안전하게</span>
                  <svg className="absolute -bottom-2 left-0 w-full h-4 text-[#ffd93d]" viewBox="0 0 200 20" preserveAspectRatio="none">
                    <path d="M0,15 Q50,5 100,15 T200,15" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
                {" "}지켜드립니다
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-[#1e3a5f]/60 max-w-2xl mx-auto leading-relaxed">
              부모님과 자녀를 연결하여 보이스피싱, 스미싱 피해를
              <br className="hidden sm:block" />
              <span className="text-[#ff6b6b] font-semibold">사전에 예방</span>하는 가족 보안 플랫폼
            </p>
          </div>

          {/* Mode Selection Cards */}
          <div className={`grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto transition-all duration-1000 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            {/* Senior Mode Card */}
            <Link href="/senior" className="group">
              <div className="relative h-full bg-white rounded-3xl p-8 shadow-xl shadow-[#1e3a5f]/5 border border-[#1e3a5f]/5 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-[#ff6b6b]/10 hover:border-[#ff6b6b]/20 hover:-translate-y-2">
                {/* Card Background Effect */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#ff6b6b]/10 to-transparent rounded-full blur-2xl transition-all duration-500 group-hover:scale-150" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#ffd93d]/10 to-transparent rounded-full blur-2xl" />

                {/* Icon */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#ff6b6b]/10 to-[#ffd93d]/10 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <span className="text-5xl filter drop-shadow-lg">👴</span>
                  </div>
                  <div className="absolute -top-2 -right-2 px-3 py-1 bg-[#ff6b6b] text-white text-xs font-bold rounded-full shadow-lg shadow-[#ff6b6b]/30">
                    부모님용
                  </div>
                </div>

                {/* Content */}
                <h2 className="text-2xl font-bold text-[#1e3a5f] mb-3 tracking-tight">
                  시니어 모드
                </h2>
                <p className="text-[#1e3a5f]/50 mb-6 text-sm leading-relaxed">
                  큰 글씨와 쉬운 인터페이스로<br />
                  편하게 사용하실 수 있어요
                </p>

                {/* Features */}
                <div className="space-y-3">
                  {[
                    { icon: "🔍", text: "의심 문자 즉시 검사" },
                    { icon: "🎮", text: "재미있는 보안 퀴즈" },
                    { icon: "🔔", text: "가족에게 바로 알림" },
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-[#1e3a5f]/70">
                      <span className="text-lg">{feature.icon}</span>
                      <span className="text-sm font-medium">{feature.text}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Arrow */}
                <div className="absolute bottom-8 right-8 w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center transition-all duration-300 group-hover:bg-[#ff6b6b] group-hover:scale-110">
                  <svg className="w-5 h-5 text-white transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Guardian Mode Card */}
            <Link href="/guardian" className="group">
              <div className="relative h-full bg-white rounded-3xl p-8 shadow-xl shadow-[#1e3a5f]/5 border border-[#1e3a5f]/5 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-[#1e3a5f]/10 hover:border-[#1e3a5f]/20 hover:-translate-y-2">
                {/* Card Background Effect */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#1e3a5f]/10 to-transparent rounded-full blur-2xl transition-all duration-500 group-hover:scale-150" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#ffd93d]/10 to-transparent rounded-full blur-2xl" />

                {/* Icon */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#1e3a5f]/10 to-[#2d5a8f]/10 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <svg className="w-10 h-10 text-[#1e3a5f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div className="absolute -top-2 -right-2 px-3 py-1 bg-[#1e3a5f] text-white text-xs font-bold rounded-full shadow-lg shadow-[#1e3a5f]/30">
                    자녀용
                  </div>
                </div>

                {/* Content */}
                <h2 className="text-2xl font-bold text-[#1e3a5f] mb-3 tracking-tight">
                  보호자 모드
                </h2>
                <p className="text-[#1e3a5f]/50 mb-6 text-sm leading-relaxed">
                  부모님의 보안 상태를<br />
                  실시간으로 확인하세요
                </p>

                {/* Features */}
                <div className="space-y-3">
                  {[
                    { icon: "📊", text: "부모님 보안 현황 대시보드" },
                    { icon: "⚡", text: "실시간 위험 알림" },
                    { icon: "🎁", text: "포인트 선물하기" },
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-[#1e3a5f]/70">
                      <span className="text-lg">{feature.icon}</span>
                      <span className="text-sm font-medium">{feature.text}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Arrow */}
                <div className="absolute bottom-8 right-8 w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center transition-all duration-300 group-hover:bg-[#2d5a8f] group-hover:scale-110">
                  <svg className="w-5 h-5 text-white transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className={`px-8 py-16 transition-all duration-1000 delay-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="max-w-5xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#1e3a5f]/5 text-[#1e3a5f]/60 text-sm font-medium mb-4">
                주요 기능
              </span>
              <h2 className="text-3xl font-bold text-[#1e3a5f] tracking-tight">
                이렇게 보호해드려요
              </h2>
            </div>

            {/* Feature Cards */}
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                  title: "AI 피싱 분석",
                  desc: "Claude AI가 의심 문자와 링크를 즉시 분석하여 위험도를 알려드립니다",
                  color: "#ff6b6b",
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  title: "보안 퀴즈 게임",
                  desc: "재미있는 퀴즈로 피싱 예방법을 배우고 포인트도 획득하세요",
                  color: "#ffd93d",
                },
                {
                  icon: (
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  ),
                  title: "가족 연결",
                  desc: "위험 감지 시 자녀에게 즉시 알림이 전송되어 빠르게 대응할 수 있어요",
                  color: "#1e3a5f",
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="group relative bg-white rounded-2xl p-6 shadow-lg shadow-[#1e3a5f]/5 border border-[#1e3a5f]/5 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${feature.color}15`, color: feature.color }}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[#1e3a5f] mb-2">{feature.title}</h3>
                  <p className="text-sm text-[#1e3a5f]/60 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className={`px-8 py-12 transition-all duration-1000 delay-900 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8f] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <svg width="100%" height="100%">
                  <pattern id="statsPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <circle cx="20" cy="20" r="2" fill="white" />
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#statsPattern)" />
                </svg>
              </div>

              <div className="relative z-10 grid sm:grid-cols-3 gap-8 text-center">
                {[
                  { value: "97%", label: "피싱 탐지율" },
                  { value: "2.5초", label: "평균 분석 시간" },
                  { value: "24/7", label: "실시간 모니터링" },
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-4xl sm:text-5xl font-bold mb-2 bg-gradient-to-r from-white to-[#ffd93d] bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-white/70 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className={`px-8 py-8 transition-all duration-1000 delay-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <img src="https://www.police.go.kr/images/police/logo.png" alt="경찰청" className="h-8 opacity-50 grayscale" onError={(e) => e.currentTarget.style.display = 'none'} />
              <div className="w-px h-6 bg-[#1e3a5f]/10" />
              <span className="text-sm text-[#1e3a5f]/40">피싱·스캠 예방을 위한 서비스 개발 경진대회</span>
            </div>
            <p className="text-xs text-[#1e3a5f]/30">
              주최: 데이터유니버스 | 후원: 경찰청 | 운영: 데이콘
            </p>
            <p className="text-xs text-[#1e3a5f]/20 mt-2">
              © 2026 Silver Link. All rights reserved.
            </p>
          </div>
        </footer>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes wave {
          0%, 100% { d: path('M0,100 Q400,50 800,100 T1600,100'); }
          50% { d: path('M0,100 Q400,150 800,100 T1600,100'); }
        }
        @keyframes wave-slow {
          0%, 100% { d: path('M0,200 Q400,150 800,200 T1600,200'); }
          50% { d: path('M0,200 Q400,250 800,200 T1600,200'); }
        }
        .animate-wave {
          animation: wave 8s ease-in-out infinite;
        }
        .animate-wave-slow {
          animation: wave-slow 12s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
