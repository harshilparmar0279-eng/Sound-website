"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface ScrollSplitTextProps {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  mode?: "hero" | "scroll";
  subRef?: React.RefObject<HTMLElement | null>;
  end?: string;
}

export function ScrollSplitText({
  lines,
  as: Tag = "h2",
  className = "",
  mode = "scroll",
  subRef,
  end = "top 62%",
}: ScrollSplitTextProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const { preloaderDone } = useSmoothScroll();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = containerRef.current;
    if (!el) return;

    const chars = el.querySelectorAll<HTMLElement>(".split-char");
    const subEl = subRef?.current ?? null;
    if (chars.length === 0) return;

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
          gsap.set(chars, { yPercent: 0, opacity: 1 });
          if (subEl) gsap.set(subEl, { y: 0, opacity: 1 });
          return;
        }

        if (mode === "hero") {
          if (!preloaderDone) {
            gsap.set(chars, { yPercent: 115, opacity: 0 });
            if (subEl) gsap.set(subEl, { y: 20, opacity: 0 });
            return;
          }

          const tl = gsap.timeline();
          tl.to(chars, {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.016,
            ease: "power3.out",
          });
          if (subEl) {
            tl.to(
              subEl,
              {
                y: 0,
                opacity: 1,
                duration: 0.45,
                ease: "power2.out",
              },
              "-=0.35"
            );
          }
          return;
        }

        // Scroll-scrubbed bidirectional reveal (scroll down = reveal, scroll up = reverse)
        gsap.set(chars, { yPercent: 115, opacity: 0 });
        if (subEl) gsap.set(subEl, { y: 20, opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            end,
            scrub: 0.8,
            fastScrollEnd: false,
          },
        });

        tl.to(chars, {
          yPercent: 0,
          opacity: 1,
          stagger: 0.025,
          ease: "none",
        });

        if (subEl) {
          tl.to(
            subEl,
            {
              y: 0,
              opacity: 1,
              ease: "none",
            },
            "<0.15"
          );
        }
      }
    );

    return () => mm.revert();
  }, [end, mode, preloaderDone, subRef]);

  return (
    <Tag
      ref={containerRef as React.RefObject<HTMLHeadingElement>}
      aria-label={lines.join(" ")}
      className={className}
    >
      {lines.map((line, lineIdx) => {
        const words = line.split(" ");
        return (
          <React.Fragment key={`${line}-${lineIdx}`}>
            {lineIdx > 0 && <br />}
            {words.map((word, wordIdx) => (
              <React.Fragment key={`${word}-${wordIdx}`}>
                <span
                  aria-hidden="true"
                  className="inline-block whitespace-nowrap"
                >
                  {Array.from(word).map((ch, chIdx) => (
                    <span
                      key={`${ch}-${chIdx}`}
                      className="inline-block overflow-hidden py-[0.06em] align-top"
                    >
                      <span className="split-char inline-block will-change-transform">
                        {ch}
                      </span>
                    </span>
                  ))}
                </span>
                {wordIdx < words.length - 1 && (
                  <span aria-hidden="true"> </span>
                )}
              </React.Fragment>
            ))}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}
