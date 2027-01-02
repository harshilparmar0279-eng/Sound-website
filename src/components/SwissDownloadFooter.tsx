"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Copy } from "lucide-react";
import { appConfig } from "@/config/app";
import { useDownloads } from "./DownloadProvider";
import { ScrollSplitText } from "./ScrollSplitText";
import { SwissTicker } from "./SwissTicker";

export function SwissDownloadFooter() {
  const { hasDownloaded, triggerDownload } = useDownloads();
  const [copied, setCopied] = useState(false);
  const subRef = useRef<HTMLDivElement>(null);
  const ctaBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const btn = ctaBtnRef.current;
    if (!btn) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduced } = context.conditions as {
          motion: boolean;
          reduced: boolean;
        };
        if (reduced) {
          gsap.set(btn, { opacity: 1, y: 0, scale: 1 });
          return;
        }
        gsap.fromTo(
          btn,
          { opacity: 0, y: 20, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: btn,
              start: "top 99%",
              end: "top 82%",
              scrub: 0.7,
              fastScrollEnd: false,
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, []);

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
      {/* Stacked Sharp Final Download Box */}
      <div className="flex flex-col gap-6 p-6 sm:p-8 lg:p-10">
        <div className="swiss-border flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end">
          <ScrollSplitText
            as="h2"
            mode="scroll"
            end="top 80%"
            lines={["100% FREE · ZERO ADS"]}
            subRef={subRef}
            className="font-display text-4xl font-bold sm:text-6xl"
          />

          <div ref={subRef} className="flex flex-wrap gap-2">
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

        {/* Full-Width CTA + Mobile Copy Link */}
        <div className="flex flex-col justify-center gap-6">
          <div>
            <button
              ref={ctaBtnRef}
              type="button"
              onClick={() => triggerDownload("footer")}
              className="w-full cursor-pointer border-2 border-[#111111] bg-[#D4FF3E] px-8 py-6 text-center text-base font-extrabold tracking-[0.1em] text-[#111111] uppercase shadow-[6px_6px_0px_#111111] transition-[background-color,color] duration-150 will-change-transform hover:bg-[#111111] hover:text-[#D4FF3E] sm:text-lg"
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
