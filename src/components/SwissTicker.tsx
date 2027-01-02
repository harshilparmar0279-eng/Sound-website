"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TICKER_TEXT =
  "KINETICS • 22 SYNCED LYRIC STYLES • 4K LIVE WALLPAPERS • 100% FREE WINDOWS APP • ~8 MB NATIVE RUST • ZERO ADS • ";

export function SwissTicker({
  position = "top",
}: {
  position?: "top" | "bottom";
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const quickSkew = gsap.quickTo(trackRef.current, "skewX", {
        duration: 0.25,
        ease: "power2.out",
      });

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const vel = gsap.utils.clamp(-8, 8, self.getVelocity() / 280);
          quickSkew(-vel);
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      className={`swiss-border w-full overflow-hidden bg-[#D4FF3E] text-[#111111] ${
        position === "top" ? "border-b" : "border-t border-b"
      }`}
    >
      <div
        ref={trackRef}
        className="swiss-marquee-track py-2 font-mono-num text-[11px] font-bold tracking-[0.08em] uppercase will-change-transform"
      >
        <span className="whitespace-nowrap pr-2">
          {TICKER_TEXT}
          {TICKER_TEXT}
          {TICKER_TEXT}
        </span>
        <span className="whitespace-nowrap pr-2" aria-hidden="true">
          {TICKER_TEXT}
          {TICKER_TEXT}
          {TICKER_TEXT}
        </span>
      </div>
    </div>
  );
}
