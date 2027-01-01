"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Check,
  Cpu,
  Gauge,
  Laptop,
  LayoutGrid,
  Music2,
  Palette,
  ShieldCheck,
} from "lucide-react";
import { useSiteTheme } from "./ThemeProvider";

gsap.registerPlugin(ScrollTrigger);

const GOOD_TO_KNOW = [
  {
    icon: Laptop,
    title: "Windows 10 & 11 (64-bit)",
    detail: "Native Tauri v2 + Rust binary (~8 MB standalone .exe / .msi).",
  },
  {
    icon: Cpu,
    title: "Low-End GPU Friendly",
    detail: "Zero-drift monotonic clock sync. Auto-pauses in fullscreen games.",
  },
  {
    icon: Music2,
    title: "Spotify, YouTube & YT Music",
    detail: "Reads Windows SMTC playback automatically — no account login.",
  },
  {
    icon: ShieldCheck,
    title: "100% Free · Zero Ads",
    detail: "No subscriptions, no paywalled styles, and zero tracking.",
  },
];

const EXTRA_CAPABILITIES = [
  {
    icon: Palette,
    label: "4 App Themes",
    value: "Album · Black · White · Glass",
  },
  {
    icon: Gauge,
    label: "Selectable FPS Pacing",
    value: "Auto · 30 · 60 · 120 FPS",
  },
  {
    icon: LayoutGrid,
    label: "16 Modular Widgets",
    value: "Custom snap-grid arrange",
  },
];

const ALL_22_STYLES = [
  "Pillar",
  "Sketch",
  "Globe",
  "Fly-Through",
  "Big Words",
  "Bloom",
  "Stars",
  "Lens",
  "Velvet",
  "Ember",
  "Kinetic",
  "Lines",
  "Echo",
  "Messages",
  "Terminal",
  "Code",
  "Branch",
  "Ship",
  "Spider",
  "Wall",
  "Collage",
  "Flash",
];

export function GoodToKnowSection() {
  const { theme } = useSiteTheme();
  const isLight = theme === "light";
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gridRef.current?.querySelectorAll(".gtk-item");
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { y: 36, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 86%",
              end: "center 55%",
              scrub: 1,
            },
          }
        );
      }

      gsap.fromTo(
        rowOneRef.current,
        { x: 24 },
        {
          x: -44,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        rowTwoRef.current,
        { x: -44 },
        {
          x: 24,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const firstHalf = ALL_22_STYLES.slice(0, 11);
  const secondHalf = ALL_22_STYLES.slice(11);

  return (
    <section
      id="specs"
      ref={sectionRef}
      className={`relative overflow-hidden border-t py-24 transition-colors duration-300 sm:py-28 ${
        isLight
          ? "border-[#121212]/10 bg-[#fbfaf7] text-[#121212]"
          : "border-white/[0.08] bg-[#090a0d] text-white"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="font-mono-num inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#f43f5e] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f43f5e]" />
              Good to know
            </span>
            <h2 className="font-editorial mt-4 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
              Crafted light. Built for Windows.
            </h2>

            <div className="mt-8 space-y-3">
              {EXTRA_CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.label}
                    className="glass-panel flex items-center gap-3 rounded-xl px-4 py-3"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#f43f5e]" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold">{cap.label}</p>
                      <p
                        className={`font-mono-num text-[11px] ${
                          isLight ? "text-[#8b8a87]" : "text-zinc-400"
                        }`}
                      >
                        {cap.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            ref={gridRef}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8"
          >
            {GOOD_TO_KNOW.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="gtk-item glass-panel rounded-2xl p-6 will-change-transform"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#f43f5e]/30 bg-[#f43f5e]/10 text-[#f43f5e]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <Check className="h-4 w-4 text-[#22c55e]" />
                  </div>
                  <h3 className="mt-5 text-base font-semibold">{item.title}</h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isLight ? "text-[#8b8a87]" : "text-zinc-400"
                    }`}
                  >
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Opposing Scroll-Scrubbed Marquee of All 22 Lyric Styles */}
        <div className="mt-20 border-t border-current/10 pt-14">
          <p className="font-mono-num text-center text-xs font-semibold tracking-widest uppercase opacity-60">
            22 Synced Lyric Styles Included
          </p>

          <div className="mt-6 space-y-3 overflow-hidden py-1">
            <div
              ref={rowOneRef}
              className="flex flex-wrap justify-center gap-2.5 will-change-transform"
            >
              {firstHalf.map((style) => (
                <span
                  key={style}
                  className="glass-panel rounded-full px-4 py-1.5 text-xs font-medium sm:text-sm"
                >
                  {style}
                </span>
              ))}
            </div>

            <div
              ref={rowTwoRef}
              className="flex flex-wrap justify-center gap-2.5 will-change-transform"
            >
              {secondHalf.map((style) => (
                <span
                  key={style}
                  className="glass-panel rounded-full px-4 py-1.5 text-xs font-medium sm:text-sm"
                >
                  {style}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
