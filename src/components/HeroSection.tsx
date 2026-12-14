"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/hotel";
import { LearnMoreButton } from "./LearnMoreLink";
import { GeneratedBlock } from "./GenerateEffects";
import { BookingDock } from "./BookingDock";

gsap.registerPlugin(ScrollTrigger);

export interface SearchQuery {
  checkIn: string;
  checkOut: string;
  guests: number;
}

interface HeroSectionProps {
  onIntroComplete: () => void;
  searchQuery: SearchQuery;
  onChangeSearch: (next: SearchQuery) => void;
  onQuickReserve: () => void;
}

export function HeroSection({
  onIntroComplete,
  searchQuery,
  onChangeSearch,
  onQuickReserve,
}: HeroSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [copyVisible, setCopyVisible] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgWrapRef = useRef<HTMLDivElement | null>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);
  const heroCopyRef = useRef<HTMLDivElement | null>(null);
  const introBlockRef = useRef<HTMLDivElement | null>(null);

  const activeSlide = HERO_SLIDES[slideIdx];

  // Silky Apple-Style Continuous Intro Choreography (Zero Snap, Overlapping Entrances)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const raf = requestAnimationFrame(() => {
        if (frameRef.current) {
          frameRef.current.style.clipPath = "inset(0% 0% 0% 0% round 26px)";
        }
        setCopyVisible(true);
        onIntroComplete();
      });
      return () => cancelAnimationFrame(raf);
    }

    const isMobile = window.innerWidth < 640;
    const initialClip = isMobile
      ? "inset(18% 9% 18% 9% round 26px)"
      : "inset(19% 30% 19% 30% round 28px)";

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      gsap.set(frameRef.current, { clipPath: initialClip });
      gsap.set(imgWrapRef.current, { scale: 1.09 });
      gsap.set(watermarkRef.current, {
        y: 44,
        scale: 0.74,
        opacity: 0.8,
      });

      // Continuous fluid expansion (starts gently with zero abrupt pause)
      tl.to(
        frameRef.current,
        {
          clipPath: "inset(0% 0% 0% 0% round 26px)",
          duration: 1.25,
          ease: "power3.inOut",
        },
        0.04
      )
        .to(
          imgWrapRef.current,
          {
            scale: 1,
            duration: 1.5,
            ease: "power2.out",
          },
          0.04
        )
        .to(
          watermarkRef.current,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.35,
            ease: "power3.out",
          },
          0.08
        )
        // Overlap navbar + hero copy smoothly before frame finishes expanding
        .call(
          () => {
            setCopyVisible(true);
            onIntroComplete();
          },
          undefined,
          0.72
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [onIntroComplete]);

  // Continuous 2D Scroll-Scrubbed Depth Settle (Never hides copy at scrollY = 0)
  useEffect(() => {
    if (!copyVisible) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (frameRef.current) {
          gsap.fromTo(
            frameRef.current,
            { scale: 1, borderRadius: "26px" },
            {
              scale: 0.96,
              borderRadius: "34px",
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "20px top",
                end: "70% top",
                scrub: 0.8,
              },
            }
          );
        }
        if (imgWrapRef.current) {
          gsap.fromTo(
            imgWrapRef.current,
            { yPercent: 0 },
            {
              yPercent: 9,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "20px top",
                end: "75% top",
                scrub: 0.8,
              },
            }
          );
        }
        if (watermarkRef.current) {
          gsap.fromTo(
            watermarkRef.current,
            { yPercent: 0, opacity: 1 },
            {
              yPercent: -16,
              opacity: 0.15,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "20px top",
                end: "55% top",
                scrub: 0.8,
              },
            }
          );
        }
        if (heroCopyRef.current) {
          gsap.fromTo(
            heroCopyRef.current,
            { y: 0, opacity: 1 },
            {
              y: -20,
              opacity: 0.12,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "30px top",
                end: "48% top",
                scrub: 0.8,
              },
            }
          );
        }
        if (introBlockRef.current) {
          gsap.fromTo(
            introBlockRef.current,
            { y: 24, opacity: 0.65 },
            {
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: introBlockRef.current,
                start: "top 92%",
                end: "top 48%",
                scrub: 0.7,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [copyVisible]);

  const cycleSlide = (dir: -1 | 1) => {
    setSlideIdx(
      (prev) => (prev + dir + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  return (
    <section ref={sectionRef} id="top" className="bg-white">
      {/* GPU Clip-Path Expanding Inset Hero Container */}
      <div className="flex min-h-[92vh] sm:min-h-[96vh] w-full items-center justify-center p-2.5 sm:p-4">
        <div
          ref={frameRef}
          style={{ clipPath: "inset(19% 30% 19% 30% round 28px)" }}
          className="relative h-[88vh] sm:h-[92vh] w-full overflow-hidden rounded-[22px] sm:rounded-[26px] bg-[#0E1012] shadow-elevated will-change-[transform,clip-path]"
        >
          {/* Architectural Background Photography */}
          <div
            ref={imgWrapRef}
            className="absolute inset-0 will-change-transform"
          >
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  idx === slideIdx ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 640px) calc(100vw - 20px), calc(100vw - 32px)"
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>

          {/* Balanced Atmospheric Scrim for Crisp Text Legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0E1012]/40 via-[#0E1012]/15 to-[#0E1012]/85"
          />

          {/* Reference-2 Signature Oversized Watermark Behind Horizon */}
          <div
            ref={watermarkRef}
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-[14%] sm:top-[12%] flex justify-center will-change-transform"
          >
            <span className="font-display text-[clamp(4.5rem,17vw,14rem)] font-semibold tracking-[-0.045em] leading-none text-white/[0.16]">
              Aryan
            </span>
          </div>

          {/* Foreground Bottom Hero Copy & Controls (Transitions.dev Staggered Texts Reveal) */}
          <div
            ref={heroCopyRef}
            className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-10 lg:p-14 will-change-transform"
          >
            <div
              className={`t-stagger flex flex-col lg:flex-row lg:items-end justify-between gap-6 ${
                copyVisible ? "is-shown" : "pointer-events-none"
              }`}
            >
              <div className="max-w-2xl">
                <p className="t-stagger-line t-stagger-line--1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/80 mb-3">
                  42 Mercer Avenue &middot; {activeSlide.caption}
                </p>

                <h1 className="t-stagger-line t-stagger-line--2 font-display text-3xl sm:text-5xl lg:text-[58px] font-medium tracking-[-0.035em] leading-[1.06] text-white">
                  {slideIdx === 0 ? (
                    <>
                      Find Your{" "}
                      <span className="font-editorial italic font-normal text-[1.08em] tracking-[-0.02em]">
                        Quiet Stay
                      </span>{" "}
                      at Aryan Hotel.
                    </>
                  ) : (
                    activeSlide.headline
                  )}
                </h1>
              </div>

              <div className="t-stagger-line t-stagger-line--3 flex flex-wrap items-center gap-3">
                <LearnMoreButton
                  label="Explore Rooms"
                  href="#rooms"
                  variant="light"
                />
                <div className="flex items-center gap-1.5 ml-1">
                  <button
                    type="button"
                    aria-label="Previous hero photograph"
                    onClick={() => cycleSlide(-1)}
                    className="btn-sweep btn-sweep--dark cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border-white/25 bg-black/35 backdrop-blur-md"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next hero photograph"
                    onClick={() => cycleSlide(1)}
                    className="btn-sweep btn-sweep--dark cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border-white/25 bg-black/35 backdrop-blur-md"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reference-2 Asymmetric Editorial Intro + Full-Width Apple Booking Pill Dock */}
      <div
        ref={introBlockRef}
        className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-10 pb-16 sm:pt-14 sm:pb-20 will-change-transform"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <GeneratedBlock
              trigger="visible"
              options={{
                variant: "text",
                duration: 2100,
                fadeDelay: 80,
                fade: 90,
                fadeStagger: 35,
                fadeBy: "word",
                particles: true,
              }}
            >
              <h2 className="traced-heading text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.035em] leading-[1.1] text-[#111315] max-w-[19ch]">
                Sixty-four quiet rooms for{" "}
                <span className="font-editorial italic font-normal text-[1.08em] tracking-[-0.015em]">
                  unhurried
                </span>{" "}
                city stays.
              </h2>
            </GeneratedBlock>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4 lg:pb-1">
            <p className="text-sm sm:text-base leading-relaxed text-[#5E646E] max-w-[52ch]">
              Brushed smoked oak, honed travertine, and triple-glazed glass
              steps from the riverfront galleries. Direct reservations include
              conservatory breakfast and thermal bath access.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#787F8A]">
              <span>Direct Rate Guarantee</span>
              <span aria-hidden="true">&middot;</span>
              <span>48h Flexible Changes</span>
              <span aria-hidden="true">&middot;</span>
              <span>Breakfast Included</span>
            </div>
          </div>
        </div>

        <BookingDock
          searchQuery={searchQuery}
          onChangeSearch={onChangeSearch}
          onQuickReserve={onQuickReserve}
        />
      </div>
    </section>
  );
}
