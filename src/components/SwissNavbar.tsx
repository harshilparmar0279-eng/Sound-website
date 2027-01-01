"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { useDownloads } from "./DownloadProvider";
import { OdometerCount } from "./OdometerCount";

const NAV_LINKS = [
  { href: "#features", label: "LYRICS" },
  { href: "#videos", label: "VIDEOS" },
  { href: "#features", label: "FEATURES" },
  { href: "#specs", label: "SPECS" },
];

export function SwissNavbar() {
  const { count, justIncremented, triggerDownload } = useDownloads();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#111111] bg-[#FFFFFF]">
      <div className="grid w-full grid-cols-12 items-stretch">
        {/* Left Cell: Brand Mark */}
        <a
          href="#top"
          className="col-span-8 flex items-center gap-3 border-r border-[#111111] px-4 py-3.5 sm:col-span-4 sm:px-6 lg:col-span-3"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#111111] text-xs font-bold text-[#D4FF3E]">
            ♫
          </span>
          <span className="micro-label whitespace-nowrap text-[#111111]">
            MUSIC COMPANION
          </span>
        </a>

        {/* Center Cell: 4 Minimal Uppercase Links */}
        <nav className="hidden items-center justify-center gap-7 border-r border-[#111111] px-4 lg:col-span-5 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="micro-label text-[#111111] transition-colors hover:bg-[#D4FF3E] hover:px-1.5"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Stats Cell: Live Download Count */}
        <div className="hidden items-center justify-center gap-2 border-r border-[#111111] px-4 sm:col-span-4 sm:flex lg:col-span-2">
          <span className="h-2 w-2 bg-[#22c55e]" />
          <span className="font-mono-num text-xs font-bold text-[#111111]">
            <OdometerCount value={count} /> DL
          </span>
          {justIncremented && (
            <span className="font-mono-num bg-[#D4FF3E] px-1 text-[10px] font-bold text-[#111111]">
              +1
            </span>
          )}
        </div>

        {/* Far-Right CTA Cell */}
        <button
          type="button"
          onClick={triggerDownload}
          className="col-span-2 hidden cursor-pointer items-center justify-center bg-[#111111] px-4 py-3.5 text-[#FFFFFF] transition-colors duration-150 hover:bg-[#D4FF3E] hover:text-[#111111] sm:col-span-4 sm:flex lg:col-span-2"
        >
          <span className="micro-label whitespace-nowrap">DOWNLOAD FREE</span>
        </button>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="col-span-4 flex cursor-pointer items-center justify-center bg-[#111111] py-3.5 text-[#FFFFFF] sm:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#111111] bg-[#FFFFFF] sm:hidden">
          <div className="grid grid-cols-2 border-b border-[#111111]">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`micro-label px-4 py-3 text-[#111111] hover:bg-[#D4FF3E] ${
                  idx % 2 === 0 ? "border-r border-[#111111]" : ""
                } ${idx < 2 ? "border-b border-[#111111]" : ""}`}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <span className="font-mono-num inline-flex items-center gap-2 text-xs font-bold">
              <span className="h-2 w-2 bg-[#22c55e]" />
              <OdometerCount value={count} /> DL
            </span>
            <button
              type="button"
              onClick={triggerDownload}
              className="micro-label cursor-pointer bg-[#111111] px-4 py-2 text-[#FFFFFF] hover:bg-[#D4FF3E] hover:text-[#111111]"
            >
              DOWNLOAD FREE
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
