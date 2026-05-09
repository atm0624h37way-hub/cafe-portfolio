import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";

/* 本文用フォント */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/* 見出し用エレガントフォント */
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Lumière – Specialty Coffee & Slow Time",
  description:
    "一杯のコーヒーが、あなたの日常を特別にする。こだわりのスペシャルティコーヒーと、ゆったりとした時間をお届けします。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
