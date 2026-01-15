import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "실버 링크 - 가족과 함께하는 보안 지킴이",
  description: "고령층 부모와 자녀를 연결하여 피싱·스캠 피해를 예방하는 가족 돌봄 플랫폼",
  keywords: ["피싱", "스캠", "보이스피싱", "시니어", "보안", "가족"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${notoSansKR.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
