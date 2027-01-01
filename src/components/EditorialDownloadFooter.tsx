"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Copy, Monitor, ShieldAlert } from "lucide-react";
import { appConfig } from "@/config/app";
import { useDownloads } from "./DownloadProvider";
import { DownloadButton } from "./DownloadButton";
import { OdometerCount } from "./OdometerCount";
import { useSiteTheme } from "./ThemeProvider";

gsap.registerPlugin(ScrollTrigger);

export function EditorialDownloadFooter() {
  const { count, hasDownloaded } = useDownloads();
  const { theme } = useSiteTheme();
  const isLight = theme === "light";

  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 44, scale: 0.97, opacity: 0.35 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            end: "top 44%",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyDownloadLink = async () => {
    const linkToCopy =
      typeof window !== "undefined" ? window.location.href : appConfig.downloadUrl;
    try {
      await navigator.clipboard.writeText(linkToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="download"
      ref={sectionRef}
      className={`relative border-t pt-24 pb-12 transition-colors duration-300 sm:pt-28 ${
        isLight
          ? "border-[#111216]/10 bg-[#fbfaf7] text-[#111216]"
          : "border-white/[0.08] bg-[#0b0c0f] text-white"
      }`}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Minimal Final Download Card */}
        <div
          ref={cardRef}
          className="glass-panel-elevated relative overflow-hidden rounded-3xl p-8 text-center will-change-transform sm:p-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,63,94,0.18)_0%,transparent_70%)] blur-3xl"
          />

          <div className="relative">
            <span className="font-mono-num inline-flex items-center gap-2 rounded-full border border-[#22c55e]/35 bg-[#22c55e]/10 px-3.5 py-1 text-xs font-semibold text-[#22c55e]">
              <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
              <OdometerCount value={count} />
              <span>+ Downloads</span>
            </span>

            <h2 className="font-editorial mt-6 text-4xl font-medium tracking-tight sm:text-6xl">
              Every song, alive on your desktop.
            </h2>

            <div className="mt-8 flex flex-col items-center justify-center gap-4">
              <DownloadButton variant="primary" />
            </div>

            {hasDownloaded && (
              <div className="mx-auto mt-6 flex max-w-md items-center gap-3 rounded-2xl border border-[#f43f5e]/35 bg-[#f43f5e]/10 px-4 py-3 text-left text-xs">
                <ShieldAlert className="h-4 w-4 shrink-0 text-[#f43f5e]" />
                <p>
                  Download started! If Windows SmartScreen appears, click{" "}
                  <strong>More info → Run anyway</strong>.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Smart Mobile Visitor Handoff (< 768px) */}
        <div className="glass-panel mt-6 rounded-2xl p-5 md:hidden">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#f43f5e]/30 bg-[#f43f5e]/10 text-[#f43f5e]">
              <Monitor className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold">Viewing on mobile?</p>
              <p
                className={`mt-1 text-xs leading-relaxed ${
                  isLight ? "text-zinc-600" : "text-zinc-400"
                }`}
              >
                Open on your Windows PC to install Music Companion.
              </p>
              <button
                type="button"
                onClick={handleCopyDownloadLink}
                className={`mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  isLight
                    ? "border-[#111216]/15 bg-white text-[#111216] hover:bg-zinc-100"
                    : "border-white/15 bg-white/[0.08] text-white hover:bg-white/15"
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#22c55e]" />
                    <span className="text-[#22c55e]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#f43f5e]" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Clean Minimal Footer */}
        <footer
          className={`mt-20 flex flex-col items-center justify-between gap-4 border-t pt-8 text-xs sm:flex-row ${
            isLight
              ? "border-[#111216]/10 text-zinc-500"
              : "border-white/[0.08] text-zinc-500"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`font-semibold ${
                isLight ? "text-[#111216]" : "text-white"
              }`}
            >
              Music Companion
            </span>
            <span className="font-mono-num rounded-full border border-current/15 px-2 py-0.5 text-[10px]">
              {appConfig.version}
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#videos" className="hover:text-[#f43f5e]">
              Videos
            </a>
            <a href="#deck" className="hover:text-[#f43f5e]">
              Features
            </a>
            <a href="#specs" className="hover:text-[#f43f5e]">
              Specs
            </a>
            <a href="#download" className="hover:text-[#f43f5e]">
              Download
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
