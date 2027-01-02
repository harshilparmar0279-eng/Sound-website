"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSplitText } from "./ScrollSplitText";
import { useSmoothScroll } from "./SmoothScrollProvider";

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

const PROBLEM_OPTIONS = [
  "Download / Install Issue",
  "Lyrics Not Syncing",
  "Beat Glow / Wallpaper Issue",
  "App Bug or Crash",
  "Feature Suggestion",
  "Other Problem",
] as const;

type FormErrors = {
  name?: string;
  email?: string;
  problemCategory?: string;
  problemDetails?: string;
};

export function AboutPageContent() {
  const { scrollTo } = useSmoothScroll();

  const heroSubRef = useRef<HTMLDivElement>(null);
  const servicesSectionRef = useRef<HTMLElement>(null);
  const creatorRef = useRef<HTMLElement>(null);
  const creatorSubRef = useRef<HTMLParagraphElement>(null);
  const formSectionRef = useRef<HTMLElement>(null);
  const formSubRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [problemCategory, setProblemCategory] = useState<string>("");
  const [problemDetails, setProblemDetails] = useState("");
  const [honey, setHoney] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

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
        const formItems =
          formSectionRef.current?.querySelectorAll<HTMLElement>(
            ".about-form-anim"
          ) ?? [];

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
          gsap.set(formItems, {
            opacity: 1,
            y: 0,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
          });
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
                end: "+=160",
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

        if (formItems.length > 0 && formSectionRef.current) {
          gsap.fromTo(
            formItems,
            {
              opacity: 0,
              y: 24,
              scale: 0.97,
              clipPath: "inset(12% 0% 0% 0%)",
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              stagger: 0.05,
              ease: "none",
              scrollTrigger: {
                trigger: formSectionRef.current,
                start: "top 96%",
                end: "+=180",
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

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = "Please enter your name.";
    }
    const trimmedEmail = email.trim();
    const isBasicEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    const isGmail = /@(gmail\.com|googlemail\.com)$/i.test(trimmedEmail);
    if (!trimmedEmail) {
      next.email = "Please enter your Gmail address.";
    } else if (!isBasicEmail || !isGmail) {
      next.email = "Please enter a valid Gmail address (e.g. yourname@gmail.com).";
    }
    if (!problemCategory) {
      next.problemCategory = "Please select the problem you are facing.";
    }
    return next;
  };

  const handleCancel = () => {
    setName("");
    setEmail("");
    setProblemCategory("");
    setProblemDetails("");
    setErrors({});
    setErrorMessage("");
    setStatus("idle");
    scrollTo("#about-top");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setErrorMessage("");
    setStatus("sending");

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/spidermanindian027@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            _replyto: email.trim(),
            problem_category: problemCategory,
            problem_details:
              problemDetails.trim() || "(No extra details provided)",
            _subject: `Kinetics Website Feedback: ${problemCategory}`,
            _template: "table",
            _captcha: "false",
            _honey: honey,
          }),
        }
      );

      const data = (await res.json()) as {
        success?: boolean | string;
        message?: string;
      };

      const isDelivered =
        res.ok && (data.success === true || data.success === "true");

      if (!isDelivered) {
        console.error("FormSubmit response:", data);
        setErrorMessage(
          data.message?.trim() ||
            "Could not send right now. Please try again in a moment."
        );
        setStatus("error");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setProblemCategory("");
      setProblemDetails("");
    } catch (err) {
      console.error("FormSubmit network error:", err);
      setErrorMessage(
        "Network error while reaching FormSubmit. Your text is safe — please try again."
      );
      setStatus("error");
    }
  };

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
            <a
              href="#feedback"
              className="micro-label border-2 border-[#111111] bg-[#D4FF3E] px-5 py-3 text-[#111111] shadow-[4px_4px_0px_#111111] transition-colors hover:bg-[#111111] hover:text-[#D4FF3E]"
            >
              SEND FEEDBACK ↓
            </a>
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

      {/* 4. Animated Feedback & Help Form */}
      <section
        id="feedback"
        ref={formSectionRef}
        className="swiss-border border-b bg-[var(--bg-page)] p-6 sm:p-8 lg:p-10"
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-8">
            <ScrollSplitText
              as="h2"
              mode="scroll"
              end="+=140"
              lines={["HAVE A PROBLEM OR IDEA?"]}
              subRef={formSubRef}
              className="font-display text-3xl font-bold sm:text-5xl"
            />
            <div ref={formSubRef}>
              <p className="mt-2 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
                Tell us what happened — we read every message and reply directly
                to your Gmail.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="about-form-anim swiss-border border bg-[var(--bg-surface)] p-6 will-change-transform sm:p-8"
          >
            {/* Honeypot anti-spam field */}
            <input
              type="text"
              name="_honey"
              value={honey}
              onChange={(e) => setHoney(e.target.value)}
              tabIndex={-1}
              autoComplete="new-password"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Name (Required) */}
              <div className="about-form-anim flex flex-col gap-2">
                <label htmlFor="fb-name" className="micro-label">
                  NAME *
                </label>
                <input
                  id="fb-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder="Your full name"
                  className="swiss-border border bg-[var(--bg-raised)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-2 focus:outline-[#D4FF3E]"
                />
                {errors.name && (
                  <span className="text-xs font-semibold text-[#e11d48]">
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Gmail ID (Required) */}
              <div className="about-form-anim flex flex-col gap-2">
                <label htmlFor="fb-email" className="micro-label">
                  GMAIL ID *
                </label>
                <input
                  id="fb-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder="yourname@gmail.com"
                  className="swiss-border border bg-[var(--bg-raised)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-2 focus:outline-[#D4FF3E]"
                />
                {errors.email && (
                  <span className="text-xs font-semibold text-[#e11d48]">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            {/* Which Problem Are You Facing? (Required) */}
            <div className="about-form-anim mt-6 flex flex-col gap-2">
              <span className="micro-label">
                WHICH PROBLEM ARE YOU FACING? *
              </span>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {PROBLEM_OPTIONS.map((option) => {
                  const selected = problemCategory === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setProblemCategory(option);
                        if (errors.problemCategory) {
                          setErrors((p) => ({ ...p, problemCategory: undefined }));
                        }
                      }}
                      className={`swiss-border cursor-pointer border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                        selected
                          ? "bg-[#D4FF3E] text-[#111111]"
                          : "bg-[var(--bg-raised)] text-[var(--text-primary)] hover:bg-[#111111] hover:text-[#D4FF3E]"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {errors.problemCategory && (
                <span className="text-xs font-semibold text-[#e11d48]">
                  {errors.problemCategory}
                </span>
              )}
            </div>

            {/* Describe Your Problem / Any Other Problem (Optional) */}
            <div className="about-form-anim mt-6 flex flex-col gap-2">
              <label htmlFor="fb-details" className="micro-label">
                DESCRIBE YOUR PROBLEM / ANY OTHER PROBLEM (OPTIONAL)
              </label>
              <textarea
                id="fb-details"
                rows={4}
                value={problemDetails}
                onChange={(e) => {
                  setProblemDetails(e.target.value);
                  if (errors.problemDetails) {
                    setErrors((p) => ({ ...p, problemDetails: undefined }));
                  }
                }}
                placeholder="Explain your problem in simple words..."
                className="swiss-border border bg-[var(--bg-raised)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-2 focus:outline-[#D4FF3E]"
              />
            </div>

            {/* Status Feedback Banners */}
            {status === "success" && (
              <div className="mt-6 border border-[#111111] bg-[#D4FF3E] px-4 py-3 text-xs font-bold text-[#111111] sm:text-sm">
                Thank you! Your message has been sent. We&apos;ll reply to your
                Gmail soon.
              </div>
            )}
            {status === "error" && (
              <div className="mt-6 border border-[#e11d48] bg-[#e11d48]/10 px-4 py-3 text-xs font-bold text-[#e11d48] sm:text-sm">
                {errorMessage ||
                  "Could not send right now. Your text is safe — please try again in a moment."}
              </div>
            )}

            {/* Exact Action Buttons: Submit + Cancel */}
            <div className="about-form-anim mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                disabled={status === "sending"}
                className="micro-label flex-1 cursor-pointer border-2 border-[#111111] bg-[#111111] px-6 py-4 text-center text-[#FFFFFF] transition-colors duration-150 hover:bg-[#D4FF3E] hover:text-[#111111] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? "SENDING..." : "SUBMIT"}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="micro-label swiss-border cursor-pointer border bg-[var(--bg-surface)] px-8 py-4 text-center text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-raised)]"
              >
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
