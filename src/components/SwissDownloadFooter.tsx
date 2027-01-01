"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { appConfig } from "@/config/app";
import { useDownloads } from "./DownloadProvider";
import { OdometerCount } from "./OdometerCount";
import { SwissTicker } from "./SwissTicker";

export function SwissDownloadFooter() {
  const { count, justIncremented, hasDownloaded, triggerDownload } =
    useDownloads();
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
    <footer id="download" className="w-full bg-[#FFFFFF] text-[#111111]">
      {/* 2-Column Sharp Final Download Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: 100% FREE. ZERO ADS. */}
        <div className="flex flex-col justify-between border-b border-[#111111] p-6 sm:p-10 lg:col-span-6 lg:border-r lg:border-b-0 lg:p-12">
          <h2 className="font-display text-4xl font-bold text-[#111111] sm:text-6xl">
            100% FREE.
            <br />
            ZERO ADS.
          </h2>

          <div className="mt-6 flex flex-wrap gap-2">
            {["WIN 10/11", "64-BIT", "~8 MB"].map((tag) => (
              <span
                key={tag}
                className="font-mono-num border border-[#111111] bg-[#F4F4F2] px-3 py-1 text-xs font-bold text-[#111111]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Solid CTA + Live Count + Mobile Copy Link */}
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-10 lg:col-span-6 lg:p-12">
          <div>
            <button
              type="button"
              onClick={triggerDownload}
              className="w-full cursor-pointer border border-[#111111] bg-[#111111] px-6 py-5 text-center text-sm font-bold tracking-[0.08em] text-[#FFFFFF] uppercase transition-colors duration-150 hover:bg-[#D4FF3E] hover:text-[#111111]"
            >
              DOWNLOAD FREE (.MSI)
            </button>

            <div className="mt-4 flex items-center justify-between border border-[#111111] bg-[#F4F4F2] px-4 py-2.5 font-mono-num text-xs font-bold">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 bg-[#22c55e]" />
                <OdometerCount value={count} />+ WINDOWS DOWNLOADS
              </span>
              {justIncremented && (
                <span className="bg-[#D4FF3E] px-1.5 py-0.5 text-[10px]">
                  +1
                </span>
              )}
            </div>

            {hasDownloaded && (
              <div className="mt-3 border border-[#111111] bg-[#D4FF3E] px-4 py-2.5 text-xs font-semibold text-[#111111]">
                Download started! SmartScreen: click{" "}
                <strong>More info → Run anyway</strong>.
              </div>
            )}
          </div>

          {/* Mobile < 768px Copy Link for PC */}
          <div className="border border-[#111111] bg-[#FFFFFF] p-4 md:hidden">
            <p className="text-xs font-semibold text-[#111111]">
              On mobile? Open this page on your Windows PC to install.
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="micro-label mt-3 inline-flex cursor-pointer items-center gap-2 border border-[#111111] bg-[#D4FF3E] px-4 py-2 text-[#111111]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>COPIED!</span>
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
