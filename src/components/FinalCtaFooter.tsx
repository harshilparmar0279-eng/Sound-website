"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, ShieldCheck, Laptop, CheckCircle2 } from "lucide-react";
import { appConfig } from "@/config/app";
import { useDownloads } from "./DownloadProvider";
import { DownloadButton } from "./DownloadButton";
import { OdometerCount } from "./OdometerCount";

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
  {
    q: "Is it really free?",
    a: "Yes — 100% free with zero ads, zero subscriptions, and zero paywalled lyric styles or equalizer bands.",
  },
  {
    q: "Does it lag low-end PCs?",
    a: "No. Music Companion is compiled natively in Rust with Tauri v2 (~8 MB installer). It idles under 0.5% CPU and automatically pauses heavy shaders whenever you launch a fullscreen game.",
  },
  {
    q: "Why does Windows SmartScreen show up?",
    a: "Independent freeware apps without an expensive annual EV code-signing certificate trigger Windows SmartScreen on early builds. Simply click 'More info' → 'Run anyway' to install safely.",
  },
];

export function FinalCtaFooter() {
  const { count } = useDownloads();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 50, scale: 0.96, opacity: 0.4 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 40%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/[0.06] pt-20 pb-12 sm:pt-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Final Glassmorphic Download Card */}
        <div
          ref={cardRef}
          className="glass-panel-elevated relative overflow-hidden rounded-3xl p-8 text-center shadow-2xl shadow-black/75 will-change-transform sm:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#f43f5e]/20 blur-3xl"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#22c55e]/30 bg-[#22c55e]/10 px-3.5 py-1 text-xs font-semibold text-[#22c55e]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Ready for {appConfig.systemRequirements}
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Upgrade Your Desktop Stage Today.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base text-zinc-400">
              One ~8 MB native installer. Zero bloatware. Built with Tauri v2 +
              Rust for effortless 60 FPS aesthetics.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4">
              <DownloadButton variant="primary" />

              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-zinc-400 sm:text-sm">
                <span className="inline-flex items-center gap-1.5 font-medium text-white">
                  <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                  <OdometerCount value={count} className="font-bold" />
                  <span>total downloads</span>
                </span>
                <span className="text-zinc-600">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Laptop className="h-3.5 w-3.5 text-zinc-400" />
                  {appConfig.systemRequirements}
                </span>
                <span className="text-zinc-600">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#22c55e]" />
                  {appConfig.version}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Item FAQ */}
        <div className="mx-auto mt-16 max-w-3xl">
          <h3 className="text-center text-xl font-bold text-white sm:text-2xl">
            Frequently Asked Questions
          </h3>

          <div className="mt-6 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="glass-panel overflow-hidden rounded-2xl transition-colors duration-200 hover:border-white/15"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-white sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#f43f5e]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/[0.06] px-5 py-4 text-sm leading-relaxed text-zinc-400">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean Footer (Zero private GitHub repo links) */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-zinc-500 sm:flex-row">
          <div className="flex items-center gap-2 text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-[#f43f5e]" />
            <span className="font-semibold">Music Companion</span>
            <span className="text-zinc-600">·</span>
            <span>Native Tauri v2 + Rust Windows App</span>
          </div>

          <div className="flex items-center gap-5">
            <a href="#lyrics" className="hover:text-white">
              Lyrics
            </a>
            <a href="#wallpapers" className="hover:text-white">
              Wallpapers
            </a>
            <a href="#audio" className="hover:text-white">
              Equalizer
            </a>
            <a href="#customize" className="hover:text-white">
              Customization
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
