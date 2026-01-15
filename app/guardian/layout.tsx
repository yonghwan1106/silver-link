"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, LayoutDashboard, Bell, Gift } from "lucide-react";

export default function GuardianLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { href: "/guardian", icon: LayoutDashboard, label: "대시보드" },
    { href: "/guardian/alerts", icon: Bell, label: "알림" },
    { href: "/guardian/rewards", icon: Gift, label: "보상" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-green-600 text-white py-4 px-6 shadow-lg">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/guardian" className="flex items-center gap-3">
            <Shield className="w-8 h-8" />
            <div>
              <span className="text-xl font-bold">실버 링크</span>
              <span className="ml-2 text-sm bg-white/20 px-2 py-0.5 rounded">
                보호자
              </span>
            </div>
          </Link>
          <Link
            href="/"
            className="text-white/80 hover:text-white text-sm"
          >
            모드 변경
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6 max-w-4xl">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 py-2 px-4 sticky bottom-0">
        <div className="container mx-auto max-w-4xl">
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
                      ? "bg-green-100 text-green-600"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="w-6 h-6 mb-1" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
