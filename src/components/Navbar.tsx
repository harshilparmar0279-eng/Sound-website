"use client";

import React, { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useDownloads } from "./DownloadProvider";
import { OdometerCount } from "./OdometerCount";
import { DownloadButton } from "./DownloadButton";
import { useSiteTheme } from "./ThemeProvider";

const NAV_LINKS = [
  { href: "#specs", label: "Lyrics" },
  { href: "#videos", label: "Videos" },
  { href: "#deck", label: "Features" },
];

export function Navbar() {
  const { count, justIncremented } = useDownloads();
  const { theme, toggleTheme } = useSiteTheme();
  const isLight = theme === "light";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 w-full border-b backdrop-blur-xl transition-[transform,opacity,background-color,border-color] duration-300 ${
        isLight
          ? "border-[#111216]/10 bg-[#fbfaf7]/85 text-[#111216]"
          : "border-white/[0.08] bg-[#0b0c0f]/85 text-white"
      } ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Minimal Logo */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight whitespace-nowrap"
        >
          <span
            className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border text-[#f43f5e] shadow-inner ${
              isLight
                ? "border-[#111216]/12 bg-[#111216]"
                : "border-white/15 bg-[#12141a]"
            }`}
          >
            ♫
          </span>
          <span className="text-base font-bold tracking-tight whitespace-nowrap">
            Music Companion
          </span>
        </a>

        {/* Desktop Anchor Links */}
        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors duration-150 ${
                isLight
                  ? "text-zinc-600 hover:text-[#111216]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Theme Toggle + Live Downloads + Compact CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isLight ? "black" : "white"} theme`}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              isLight
                ? "border-[#111216]/12 bg-white text-[#111216] hover:bg-zinc-100"
                : "border-white/12 bg-white/[0.06] text-white hover:bg-white/10"
            }`}
          >
            {isLight ? (
              <>
                <Moon className="h-3.5 w-3.5 text-[#f43f5e]" />
                <span className="hidden sm:inline">Black</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                <span className="hidden sm:inline">White</span>
              </>
            )}
          </button>

          <div
            title="Live Total Windows Downloads"
            className={`glass-panel hidden items-center gap-2 rounded-full px-3 py-1.5 text-xs transition-colors duration-300 sm:inline-flex ${
              justIncremented ? "border-[#22c55e]/50 bg-[#22c55e]/10" : ""
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="emerald-pulse-ring absolute inset-0 rounded-full bg-[#22c55e]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
            </span>
            <OdometerCount value={count} className="font-semibold" />
            {justIncremented && (
              <span className="font-mono-num text-[11px] font-bold text-[#22c55e]">
                +1
              </span>
            )}
          </div>

          <DownloadButton
            variant="compact"
            label="Download"
            className="hidden sm:inline-flex"
          />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border md:hidden ${
              isLight
                ? "border-[#111216]/12 bg-white text-[#111216]"
                : "border-white/10 bg-white/[0.04] text-zinc-300"
            }`}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div
          className={`border-t px-4 py-4 backdrop-blur-xl md:hidden ${
            isLight
              ? "border-[#111216]/10 bg-[#fbfaf7]/95"
              : "border-white/[0.06] bg-[#12141a]/95"
          }`}
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium hover:text-[#f43f5e]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-current/10 pt-3">
              <div className="inline-flex items-center gap-2 text-xs">
                <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                <OdometerCount value={count} className="font-semibold" />
                <span>downloads</span>
              </div>
              <DownloadButton variant="compact" label="Download" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
