"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { appConfig } from "@/config/app";
import { useDownloads } from "./DownloadProvider";
import { SwissTicker } from "./SwissTicker";

export function SwissDownloadFooter() {
  const { hasDownloaded, triggerDownload } = useDownloads();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const link =
      typeof window !== "undefined" ? window.location.href : appConfig.downloadUrl;
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      // Ignore clipboard failures
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer
      id="download"
      className="w-full bg-[var(--bg-surface)] text-[var(--text-primary)]"
    >
      {/* 2-Column Sharp Final Download Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: 100% FREE / ZERO ADS */}
        <div className="swiss-border flex flex-col justify-between border-b p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0 lg:p-10">
          <h2 className="font-display text-4xl font-bold sm:text-6xl">
            100% FREE
            <br />
            ZERO ADS
          </h2>

          <div className="mt-6 flex flex-wrap gap-2">
            {["KINETICS", "WIN 10/11", "64-BIT", "~8 MB"].map((tag) => (
              <span
                key={tag}
                className="swiss-border font-mono-num border bg-[var(--bg-raised)] px-3 py-1 text-xs font-bold text-[var(--text-primary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Solid CTA + Mobile Copy Link (No placeholder download counter) */}
        <div className="flex flex-col justify-center gap-6 p-6 sm:p-8 lg:col-span-6 lg:p-10">
          <div>
            <button
              type="button"
              onClick={() => triggerDownload("footer")}
              className="w-full cursor-pointer border-2 border-[#111111] bg-[#D4FF3E] px-6 py-5 text-center text-sm font-bold tracking-[0.08em] text-[#111111] uppercase shadow-[4px_4px_0px_#111111] transition-[transform,background-color,color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-[#D4FF3E]"
            >
              DOWNLOAD FREE (.MSI)
            </button>

            {hasDownloaded && (
              <div className="mt-4 border border-[#111111] bg-[#D4FF3E] px-4 py-3 text-xs font-semibold text-[#111111]">
                Download started — SmartScreen: click{" "}
                <strong>More info → Run anyway</strong>
              </div>
            )}
          </div>

          {/* Mobile < 768px Copy Link for PC */}
          <div className="swiss-border border bg-[var(--bg-raised)] p-4 md:hidden">
            <p className="text-xs font-semibold">
              On mobile? Open this page on your Windows PC to install
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="micro-label mt-3 inline-flex cursor-pointer items-center gap-2 border border-[#111111] bg-[#D4FF3E] px-4 py-2 text-[#111111]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>COPY LINK FOR PC</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width Acid-Lime Marquee */}
      <SwissTicker position="bottom" />
    </footer>
  );
}
