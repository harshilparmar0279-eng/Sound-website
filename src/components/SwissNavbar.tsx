"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useSiteTheme } from "./ThemeProvider";

const NAV_LINKS = [
  { href: "/#top", label: "LYRICS" },
  { href: "/#features", label: "FEATURES" },
  { href: "/#specs", label: "SPECS" },
];

export function SwissNavbar() {
  const pathname = usePathname();
  const isAbout = pathname === "/about";
  const { theme, toggleTheme } = useSiteTheme();
  const isDark = theme === "dark";
  const [mobileOpen, setMobileOpen] = useState(false);

  const rightHref = isAbout ? "/" : "/about";
  const rightLabel = isAbout ? "BACK TO KINETICS" : "ABOUT US";

  return (
    <header className="swiss-border sticky top-0 z-40 w-full border-b bg-[var(--bg-surface)] text-[var(--text-primary)]">
      <div className="grid w-full grid-cols-12 items-stretch">
        {/* Left Cell: Brand Mark */}
        <Link
          href="/"
          className="swiss-border col-span-6 flex items-center gap-3 border-r px-6 py-4 sm:col-span-5 lg:col-span-3 lg:px-8"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#D4FF3E] text-xs font-bold text-[#111111]">
            ♫
          </span>
          <span className="micro-label whitespace-nowrap">
            KINETICS
          </span>
        </Link>

        {/* Center Cell: Minimal Uppercase Links */}
        <nav className="swiss-border hidden items-center justify-center gap-8 border-r px-6 lg:col-span-5 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="micro-label transition-colors hover:bg-[#D4FF3E] hover:px-1.5 hover:text-[#111111]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Theme Switcher Cell: White / Black */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${isDark ? "white" : "black"} theme`}
          className="swiss-border col-span-3 flex cursor-pointer items-center justify-center gap-2 border-r bg-[var(--bg-raised)] px-3 py-4 transition-colors hover:bg-[#D4FF3E] hover:text-[#111111] sm:col-span-3 lg:col-span-2"
        >
          {isDark ? (
            <>
              <Sun className="h-3.5 w-3.5" />
              <span className="micro-label hidden sm:inline">WHITE</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5" />
              <span className="micro-label hidden sm:inline">BLACK</span>
            </>
          )}
        </button>

        {/* Far-Right CTA Cell: About Us / Back to Kinetics */}
        <Link
          href={rightHref}
          className="hidden cursor-pointer items-center justify-center bg-[var(--cta-bg)] px-6 py-4 text-[var(--cta-text)] transition-colors duration-150 hover:bg-[#D4FF3E] hover:text-[#111111] sm:col-span-4 sm:flex lg:col-span-2"
        >
          <span className="micro-label whitespace-nowrap">{rightLabel}</span>
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="col-span-3 flex cursor-pointer items-center justify-center bg-[var(--cta-bg)] py-4 text-[var(--cta-text)] sm:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="swiss-border border-t bg-[var(--bg-surface)] sm:hidden">
          <div className="swiss-border grid grid-cols-3 border-b">
            {NAV_LINKS.map((item, idx) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`micro-label swiss-border px-4 py-3 text-center hover:bg-[#D4FF3E] hover:text-[#111111] ${
                  idx < 2 ? "border-r" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="px-6 py-4">
            <Link
              href={rightHref}
              onClick={() => setMobileOpen(false)}
              className="micro-label block w-full cursor-pointer bg-[var(--cta-bg)] px-4 py-3 text-center text-[var(--cta-text)] hover:bg-[#D4FF3E] hover:text-[#111111]"
            >
              {rightLabel}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
