"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, Home, Search, Gamepad2, Users } from "lucide-react";

export default function SeniorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { href: "/senior", icon: Home, label: "홈" },
    { href: "/senior/check", icon: Search, label: "검사" },
    { href: "/senior/quiz", icon: Gamepad2, label: "퀴즈" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col text-lg">
      {/* Header */}
      <header className="bg-blue-600 text-white py-4 px-6 shadow-lg">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/senior" className="flex items-center gap-3">
            <Shield className="w-8 h-8" />
            <span className="text-2xl font-bold">실버 링크</span>
          </Link>
          <Link
            href="/"
            className="text-white/80 hover:text-white text-base"
          >
            모드 변경
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6 max-w-2xl">
        {children}
      </main>

      {/* Bottom Navigation - Senior Friendly */}
      <nav className="bg-white border-t-2 border-gray-200 py-2 px-4 sticky bottom-0">
        <div className="container mx-auto max-w-2xl">
          <div className="flex justify-around">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center py-2 px-6 rounded-xl transition-colors ${
                    isActive
                      ? "bg-blue-100 text-blue-600"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="w-8 h-8 mb-1" />
                  <span className="text-base font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
