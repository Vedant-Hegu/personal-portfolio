"use client";

import { useState } from "react";

const links = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" },
];

export default function PortfolioNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="px-5 pt-6 md:px-10">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/[0.17] bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.045)_55%,rgba(255,255,255,0.075))] px-6 py-3 shadow-[0_12px_48px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_0_rgba(255,255,255,0.04)] backdrop-blur-2xl backdrop-saturate-150 before:pointer-events-none before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent before:content-['']">
        <a href="/" className="text-lg font-semibold tracking-tight">
          Vedant<span className="text-fuchsia-400">.</span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-white/65 transition hover:bg-white/10 hover:text-white"
            >
              {link.name}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm transition hover:bg-white/20 md:block"
        >
          Let&apos;s talk ↗
        </a>
        <button
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="rounded-full border border-white/15 bg-white/10 px-4 py-2 md:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
        {menuOpen && (
          <div className="absolute left-0 top-[calc(100%+12px)] flex w-full flex-col gap-2 rounded-3xl border border-white/15 bg-[#17101d]/95 p-5 shadow-2xl backdrop-blur-2xl md:hidden">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-white/75 hover:bg-white/10"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
