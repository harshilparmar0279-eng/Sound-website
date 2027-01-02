"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSplitText } from "./ScrollSplitText";

const SERVICES = [
  {
    title: "LIVE SYNCED LYRICS",
    desc: "22 animated lyric styles that move in real time with Spotify, YouTube, and YouTube Music.",
    tag: "22 STYLES",
  },
  {
    title: "BEAT GLOW & RIM LIGHT",
    desc: "Smooth edge lighting that dances with your song's beat in any color you pick.",
    tag: "AUDIO REACTIVE",
  },
  {
    title: "4K WALLPAPERS & WEATHER",
    desc: "Bring your desktop alive with smooth wallpapers and subtle snow, rain, or blossom effects.",
    tag: "LIVE + SAVED",
  },
  {
    title: "DYNAMIC ISLAND & STUDIO EQ",
    desc: "Quick music controls at the top of your screen plus clean sound tuning and keycap sounds.",
    tag: "WINDOWS 10/11",
  },
  {
    title: "100% FREE & PRIVATE",
    desc: "Zero ads, zero location tracking, ultra-light (~8 MB), and completely free for everyone on Windows 10/11.",
    tag: "~8 MB RUST",
  },
];

export function AboutPageContent() {
  const heroSubRef = useRef<HTMLDivElement>(null);
  const servicesSectionRef = useRef<HTMLElement>(null);
  const creatorRef = useRef<HTMLElement>(null);
  const creatorSubRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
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

        const cards =
          servicesSectionRef.current?.querySelectorAll<HTMLElement>(
            ".about-service-card"
          ) ?? [];
        const serviceTexts =
          servicesSectionRef.current?.querySelectorAll<HTMLElement>(
            ".about-service-text"
          ) ?? [];
        const creatorInner =
          creatorRef.current?.querySelector<HTMLElement>(".about-creator-inner");
        const creatorBadge =
          creatorRef.current?.querySelector<HTMLElement>(".about-creator-badge");

        if (reduced) {
          gsap.set(cards, {
            opacity: 1,
            y: 0,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
          });
          gsap.set(serviceTexts, {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
          });
          if (creatorInner) gsap.set(creatorInner, { opacity: 1, y: 0, scaleX: 1 });
          if (creatorBadge) gsap.set(creatorBadge, { opacity: 1, y: 0, scale: 1 });
          return;
        }

        if (cards.length > 0 && servicesSectionRef.current) {
          gsap.fromTo(
            cards,
            {
              opacity: 0,
              y: 36,
              scale: 0.96,
              clipPath: "inset(10% 0% 0% 0%)",
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: servicesSectionRef.current,
                start: "top 94%",
                end: "top 55%",
                scrub: 0.85,
                fastScrollEnd: false,
              },
            }
          );
        }

        if (serviceTexts.length > 0 && servicesSectionRef.current) {
          gsap.fromTo(
            serviceTexts,
            {
              opacity: 0,
              y: 22,
              clipPath: "inset(100% 0% 0% 0%)",
            },
            {
              opacity: 1,
              y: 0,
              clipPath: "inset(0% 0% 0% 0%)",
              stagger: 0.05,
              ease: "none",
              scrollTrigger: {
                trigger: servicesSectionRef.current,
                start: "top 90%",
                end: "top 50%",
                scrub: 0.8,
                fastScrollEnd: false,
              },
            }
          );
        }

        if (creatorInner && creatorRef.current) {
          gsap.fromTo(
            creatorInner,
            { opacity: 0, y: 28, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: creatorRef.current,
                start: "top 95%",
                end: "+=140",
                scrub: 0.8,
                fastScrollEnd: false,
              },
            }
          );
        }

        if (creatorBadge && creatorRef.current) {
          gsap.fromTo(
            creatorBadge,
            { opacity: 0, y: 16, scale: 0.92 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: creatorRef.current,
                start: "top 95%",
                end: "+=120",
                scrub: 0.75,
                fastScrollEnd: false,
              },
            }
          );
        }
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <main id="about-top" className="w-full bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* 1. Hero Box — Who We Are */}
      <section className="swiss-border grid grid-cols-1 border-b lg:grid-cols-12">
        <div className="swiss-border border-b p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0 lg:p-10">
          <span className="micro-label mb-4 inline-block border border-[#111111] bg-[#D4FF3E] px-2.5 py-1 text-[#111111]">
            WHO WE ARE
          </span>
          <ScrollSplitText
            as="h1"
            mode="hero"
            lines={["ABOUT", "KINETICS."]}
            subRef={heroSubRef}
            className="font-display text-5xl font-bold sm:text-7xl lg:text-[5.5rem]"
          />
        </div>

        <div
          ref={heroSubRef}
          className="flex flex-col justify-between gap-6 bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-6 lg:p-10"
        >
          <p className="max-w-xl text-base font-medium leading-relaxed text-[var(--text-primary)] sm:text-lg">
            We built <strong>Kinetics</strong> to make your Windows desktop feel
            alive while you listen to music. No clutter, no ads, and no hidden
            fees — just a fast, friendly app made for people who love music.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="micro-label swiss-border inline-flex items-center border bg-[var(--bg-raised)] px-5 py-3 text-[var(--text-primary)] transition-colors hover:bg-[#D4FF3E] hover:text-[#111111]"
            >
              ← BACK TO KINETICS
            </Link>
          </div>
        </div>
      </section>

      {/* 2. What Kinetics Does & Services We Provide */}
      <section
        ref={servicesSectionRef}
        className="swiss-border border-b bg-[var(--bg-surface)]"
      >
        <div className="swiss-border border-b p-6 sm:p-8 lg:p-10">
          <ScrollSplitText
            as="h2"
            mode="scroll"
            lines={["WHAT KINETICS DOES"]}
            className="font-display text-3xl font-bold sm:text-5xl"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((item, idx) => (
            <div
              key={item.title}
              className={`about-service-card swiss-border flex flex-col justify-between gap-5 border-b p-6 will-change-transform sm:p-8 ${
                idx < 3 ? "lg:border-r" : idx === 3 ? "lg:border-r" : ""
              } ${idx % 2 === 0 ? "md:border-r" : "md:border-r-0 lg:border-r"} ${
                idx === SERVICES.length - 1 ? "md:col-span-2 lg:col-span-2 lg:border-r-0" : ""
              }`}
            >
              <div>
                <span className="about-service-text font-mono-num inline-block border border-[#111111] bg-[#D4FF3E] px-2.5 py-0.5 text-[10px] font-bold text-[#111111] will-change-transform">
                  {item.tag}
                </span>
                <ScrollSplitText
                  as="h3"
                  mode="scroll"
                  end="+=140"
                  lines={[item.title]}
                  className="font-display mt-4 text-2xl font-bold sm:text-3xl"
                />
                <p className="about-service-text mt-2 text-xs font-medium leading-relaxed text-[var(--text-secondary)] will-change-transform sm:text-sm">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Creator Box (Acid-Lime #D4FF3E Highlight) */}
      <section
        ref={creatorRef}
        className="swiss-border border-b bg-[#D4FF3E] text-[#111111]"
      >
        <div className="about-creator-inner flex flex-col justify-between gap-4 p-6 will-change-transform sm:p-8 lg:flex-row lg:items-center lg:p-10">
          <div>
            <span className="about-creator-badge micro-label inline-block border border-[#111111] bg-[#FFFFFF] px-2.5 py-1 text-[#111111] will-change-transform">
              THE CREATOR
            </span>
            <ScrollSplitText
              as="h2"
              mode="scroll"
              end="+=140"
              lines={["Created by Harshil Parmar"]}
              subRef={creatorSubRef}
              className="font-display mt-3 text-3xl font-bold sm:text-5xl"
            />
          </div>
          <p
            ref={creatorSubRef}
            className="max-w-md text-sm font-semibold leading-relaxed text-[#111111] sm:text-base"
          >
            Built with care to give every Windows user a better music experience.
          </p>
        </div>
      </section>
    </main>
  );
}
