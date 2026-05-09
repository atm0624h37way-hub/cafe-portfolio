"use client";

import { useState, useEffect } from "react";

/* ナビゲーションリンクの型定義 */
type NavLink = {
  href: string;
  label: string;
};

const navLinks: NavLink[] = [
  { href: "#menu", label: "MENU" },
  { href: "#concept", label: "CONCEPT" },
  { href: "#access", label: "ACCESS" },
];

export default function Header() {
  /* スクロール量に応じてヘッダーの背景を変える */
  const [scrolled, setScrolled] = useState(false);
  /* モバイルメニューの開閉状態 */
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cafe-dark/95 backdrop-blur-sm shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* ロゴ */}
        <a
          href="#top"
          className="font-display text-2xl tracking-[0.2em] text-white"
        >
          Lumière
        </a>

        {/* デスクトップナビゲーション */}
        <nav className="hidden md:flex gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/70 hover:text-white text-xs tracking-widest transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* ハンバーガーボタン（スマホ用） */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="メニューを開閉する"
        >
          <span
            className={`block w-6 h-px bg-white transition-all duration-300 origin-center ${
              mobileOpen ? "rotate-45 translate-y-[6px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-white transition-opacity duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-white transition-all duration-300 origin-center ${
              mobileOpen ? "-rotate-45 -translate-y-[6px]" : ""
            }`}
          />
        </button>
      </div>

      {/* モバイルドロワー */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-cafe-dark/95 backdrop-blur-sm ${
          mobileOpen ? "max-h-48" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-5 gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/70 hover:text-white text-xs tracking-widest transition-colors duration-200"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
