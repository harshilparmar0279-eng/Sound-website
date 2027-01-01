"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import {
  CustomizationSuiteWindow,
  DECK_SLIDES,
  DynamicIslandWindow,
  KeycapSandboxWindow,
  LiveWallpaperWindow,
  LockScreenCoverWindow,
  LyricSwitcherWindow,
  StudioEqBeatGlowWindow,
  WeatherCanvasWindow,
} from "./deck/DeckWindows";
import { useSiteTheme } from "./ThemeProvider";

gsap.registerPlugin(ScrollTrigger);

function renderDeckWindow(index: number) {
  switch (index) {
    case 0:
      return <DynamicIslandWindow />;
    case 1:
      return <LyricSwitcherWindow />;
    case 2:
      return <LockScreenCoverWindow />;
    case 3:
      return <LiveWallpaperWindow />;
    case 4:
      return <WeatherCanvasWindow />;
    case 5:
      return <StudioEqBeatGlowWindow />;
    case 6:
      return <CustomizationSuiteWindow />;
    case 7:
    default:
      return <KeycapSandboxWindow />;
  }
}

export function ScrollDeckSection() {
  const { theme } = useSiteTheme();
  const isLight = theme === "light";

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const windowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const totalSlides = DECK_SLIDES.length;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=2600",
        pin: stageRef.current,
        scrub: true, // 0-delay 1:1 scroll lock with zero lag
        anticipatePin: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          const slideFloat = progress * (totalSlides - 1);
          const nearest = Math.round(slideFloat);
          setActiveIndex((prev) => (prev !== nearest ? nearest : prev));

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${Math.max(
              0.04,
              progress
            )})`;
          }

          for (let i = 0; i < totalSlides; i++) {
            const el = windowRefs.current[i];
            if (!el) continue;

            const delta = i - slideFloat; // negative = swiped left, positive = entering from right
            const absDelta = Math.abs(delta);
            const t = Math.min(1, absDelta);
            const eased = t * t * (3 - 2 * t);

            // Horizontal left-to-right / right-to-left swipe (GPU transform only)
            const xPercent = delta * 106;
            const scale = 1 - eased * 0.06;
            const opacity = Math.max(0, 1 - eased * 1.05);

            el.style.transform = `translate3d(${xPercent.toFixed(
              2
            )}%, 0, 0) scale(${scale.toFixed(4)})`;
            el.style.opacity = opacity.toFixed(3);
            el.style.zIndex = String(Math.round(30 - absDelta * 10));
            el.style.pointerEvents = absDelta < 0.45 ? "auto" : "none";
          }
        },
      });

      stRef.current = st;
    }, sectionRef);

    return () => ctx.revert();
  }, [totalSlides]);

  const jumpToSlide = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, targetIdx));
      const st = stRef.current;
      if (!st) return;

      const targetScroll =
        st.start + (clamped / (totalSlides - 1)) * (st.end - st.start);
      window.scrollTo({
        top: targetScroll,
        behavior: "smooth",
      });
    },
    [totalSlides]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && expandedIndex !== null) {
        setExpandedIndex(null);
        return;
      }

      const tag = (document.activeElement?.tagName || "").toUpperCase();
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "ArrowRight") {
        jumpToSlide(activeIndex + 1);
      } else if (e.key === "ArrowLeft") {
        jumpToSlide(activeIndex - 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, expandedIndex, jumpToSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (Math.abs(diff) > 45) {
      jumpToSlide(diff > 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const currentSlide = DECK_SLIDES[activeIndex];

  return (
    <section
      id="deck"
      ref={sectionRef}
      className={`relative w-full border-t transition-colors duration-300 ${
        isLight
          ? "border-[#111216]/8 bg-[#fbfaf7] text-[#111216]"
          : "border-white/[0.08] bg-[#0b0c0f] text-white"
      }`}
    >
      {/* Pinned Viewport Stage with Comfortable Padding */}
      <div
        ref={stageRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden px-4 pt-22 pb-10 sm:px-8 lg:px-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 theme-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,63,94,0.1)_0%,transparent_68%)] blur-3xl"
        />

        {/* Top Chapter Headline */}
        <div className="relative z-20 mx-auto w-full max-w-3xl px-2 text-center">
          <div className="glass-panel inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono-num text-[11px] font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f43f5e]" />
            <span>
              {currentSlide.num} / 0{totalSlides}
            </span>
          </div>

          <h2 className="font-editorial mt-3 text-3xl font-medium tracking-tight sm:text-5xl">
            {currentSlide.title}
          </h2>
          <p
            className={`mx-auto mt-2 max-w-lg text-sm sm:text-base ${
              isLight ? "text-zinc-600" : "text-zinc-400"
            }`}
          >
            {currentSlide.caption}
          </p>
        </div>

        {/* Center Horizontal Swipe Window Stage */}
        <div className="relative z-20 mx-auto my-5 h-[420px] w-full max-w-3xl sm:h-[455px]">
          {DECK_SLIDES.map((slide, idx) => (
            <div
              key={slide.num}
              ref={(el) => {
                windowRefs.current[idx] = el;
              }}
              style={{
                opacity: idx === 0 ? 1 : 0,
                transform:
                  idx === 0
                    ? "translate3d(0%, 0, 0) scale(1)"
                    : "translate3d(106%, 0, 0) scale(0.94)",
                pointerEvents: idx === 0 ? "auto" : "none",
              }}
              className={`absolute inset-0 flex flex-col overflow-hidden rounded-3xl border will-change-transform ${
                isLight
                  ? "border-[#111216]/12 bg-white/95 text-[#111216] shadow-[0_24px_70px_-16px_rgba(17,18,22,0.14)]"
                  : "border-white/12 bg-[#12141a]/95 text-white shadow-[0_32px_90px_-16px_rgba(0,0,0,0.7)]"
              }`}
            >
              {/* Window Top Chrome */}
              <div
                onClick={() => setExpandedIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setExpandedIndex(idx);
                  }
                }}
                title="Expand preview"
                className={`flex cursor-pointer items-center justify-between border-b px-5 py-3.5 transition-colors ${
                  isLight
                    ? "border-[#111216]/8 bg-zinc-50/90 hover:bg-zinc-100/90"
                    : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f43f5e]/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]/75" />
                  <span
                    className={`ml-2 text-xs font-semibold ${
                      isLight ? "text-zinc-700" : "text-zinc-300"
                    }`}
                  >
                    {slide.title}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                    isLight
                      ? "border-[#111216]/10 bg-white text-zinc-700"
                      : "border-white/10 bg-white/[0.05] text-zinc-300"
                  }`}
                >
                  <Maximize2 className="h-3 w-3 text-[#f43f5e]" />
                  <span className="hidden sm:inline">Expand</span>
                </span>
              </div>

              {/* Comfortable Inner Padding */}
              <div className="min-h-0 flex-1 p-5 sm:p-6">
                {renderDeckWindow(idx)}
              </div>
            </div>
          ))}
        </div>

        {/* Floating Bottom-Center Chapter HUD Pill */}
        <div className="relative z-30 mx-auto flex w-full max-w-md flex-col items-center gap-2.5 pt-2">
          <div className="glass-panel-elevated flex items-center gap-3 rounded-full px-3 py-2">
            <button
              type="button"
              onClick={() => jumpToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous feature window"
              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                isLight
                  ? "border-[#111216]/12 bg-black/5 text-[#111216] hover:bg-black/10"
                  : "border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/10"
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5 px-1">
              <span className="font-mono-num text-xs font-bold">
                {currentSlide.num} / 0{totalSlides}
              </span>
              <div className="hidden items-center gap-1.5 sm:flex">
                {DECK_SLIDES.map((s, idx) => (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => jumpToSlide(idx)}
                    aria-label={`Jump to ${s.title}`}
                    className={`h-1.5 cursor-pointer rounded-full transition-[width,background-color] duration-150 ${
                      idx === activeIndex
                        ? "w-5 bg-[#f43f5e]"
                        : isLight
                        ? "w-1.5 bg-[#111216]/20 hover:bg-[#111216]/45"
                        : "w-1.5 bg-white/20 hover:bg-white/45"
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => jumpToSlide(activeIndex + 1)}
              disabled={activeIndex === totalSlides - 1}
              aria-label="Next feature window"
              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                isLight
                  ? "border-[#111216]/12 bg-black/5 text-[#111216] hover:bg-black/10"
                  : "border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/10"
              }`}
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div
            className={`h-[2px] w-48 overflow-hidden rounded-full ${
              isLight ? "bg-[#111216]/10" : "bg-white/10"
            }`}
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[#f43f5e] will-change-transform"
              style={{ transform: "scaleX(0.04)" }}
            />
          </div>
        </div>
      </div>

      {/* Click-to-Expand Modal Overlay */}
      {expandedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Expanded preview: ${DECK_SLIDES[expandedIndex].title}`}
          onClick={() => setExpandedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`flex h-[540px] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border shadow-2xl ${
              isLight
                ? "border-[#111216]/15 bg-white text-[#111216]"
                : "border-white/15 bg-[#12141a] text-white"
            }`}
          >
            <div
              className={`flex items-center justify-between border-b px-5 py-3.5 ${
                isLight
                  ? "border-[#111216]/10 bg-zinc-50"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono-num rounded-full bg-[#f43f5e]/15 px-2.5 py-0.5 text-xs font-bold text-[#f43f5e]">
                  {DECK_SLIDES[expandedIndex].num} / 0{totalSlides}
                </span>
                <h3 className="text-sm font-semibold">
                  {DECK_SLIDES[expandedIndex].title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setExpandedIndex(null)}
                aria-label="Close expanded preview"
                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border ${
                  isLight
                    ? "border-[#111216]/12 bg-white text-zinc-700 hover:bg-zinc-100"
                    : "border-white/10 bg-white/[0.06] text-zinc-300 hover:bg-white/15 hover:text-white"
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="min-h-0 flex-1 p-5 sm:p-7">
              {renderDeckWindow(expandedIndex)}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
