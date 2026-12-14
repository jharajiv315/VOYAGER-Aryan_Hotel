"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/hotel";
import { LearnMoreButton } from "./LearnMoreLink";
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

  // Zero-Clip-Path Pure GPU Intro (120fps smooth scale + opacity settle)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const raf = requestAnimationFrame(() => {
        setCopyVisible(true);
        onIntroComplete();
      });
      return () => cancelAnimationFrame(raf);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      gsap.set(frameRef.current, { scale: 0.96, opacity: 0.88 });
      gsap.set(imgWrapRef.current, { scale: 1.04 });
      gsap.set(watermarkRef.current, { y: 14, opacity: 0.65 });

      tl.to(
        frameRef.current,
        {
          scale: 1,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "opacity",
        },
        0
      )
        .to(
          imgWrapRef.current,
          {
            scale: 1,
            duration: 1.05,
            ease: "power2.out",
          },
          0
        )
        .to(
          watermarkRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
          },
          0.03
        )
        .call(
          () => {
            setCopyVisible(true);
            onIntroComplete();
          },
          undefined,
          0.16
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [onIntroComplete]);

  // Pure GPU Scroll Scrubbing synced directly to Lenis (scrub: true = zero double-lag)
  useEffect(() => {
    if (!copyVisible) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (frameRef.current) {
          gsap.fromTo(
            frameRef.current,
            { scale: 1 },
            {
              scale: 0.97,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "20px top",
                end: "70% top",
                scrub: true,
              },
            }
          );
        }
        if (imgWrapRef.current) {
          gsap.fromTo(
            imgWrapRef.current,
            { yPercent: 0 },
            {
              yPercent: 8,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "20px top",
                end: "75% top",
                scrub: true,
              },
            }
          );
        }
        if (watermarkRef.current) {
          gsap.fromTo(
            watermarkRef.current,
            { yPercent: 0, opacity: 1 },
            {
              yPercent: -14,
              opacity: 0.15,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "20px top",
                end: "55% top",
                scrub: true,
              },
            }
          );
        }
        if (heroCopyRef.current) {
          gsap.fromTo(
            heroCopyRef.current,
            { y: 0, opacity: 1 },
            {
              y: -16,
              opacity: 0.15,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "30px top",
                end: "48% top",
                scrub: true,
              },
            }
          );
        }
        if (introBlockRef.current) {
          gsap.fromTo(
            introBlockRef.current,
            { y: 18, opacity: 0.85 },
            {
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: introBlockRef.current,
                start: "top 95%",
                end: "top 60%",
                scrub: true,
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
      <div className="flex w-full items-center justify-center p-2 sm:p-4">
        <div
          ref={frameRef}
          className="relative h-[84svh] min-h-[540px] max-h-[860px] sm:h-[92svh] w-full overflow-hidden rounded-[22px] sm:rounded-[26px] bg-[#0E1012] shadow-elevated will-change-transform"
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
                  sizes="(max-width: 640px) calc(100vw - 16px), calc(100vw - 32px)"
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0E1012]/45 via-[#0E1012]/15 to-[#0E1012]/85"
          />

          <div
            ref={watermarkRef}
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-[22%] sm:top-[13%] flex justify-center will-change-transform"
          >
            <span className="font-display text-[clamp(4.2rem,22vw,14rem)] font-semibold tracking-[-0.045em] leading-none text-white/[0.15]">
              Aryan
            </span>
          </div>

          {/* Foreground Bottom Hero Copy & Controls */}
          <div
            ref={heroCopyRef}
            className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-10 lg:p-14 will-change-transform"
          >
            <div
              className={`t-stagger flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 ${
                copyVisible ? "is-shown" : "pointer-events-none"
              }`}
            >
              <div className="max-w-2xl">
                <p className="t-stagger-line t-stagger-line--1 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-white/80 mb-2 sm:mb-3">
                  42 Mercer Avenue &middot; {activeSlide.caption}
                </p>

                <h1 className="t-stagger-line t-stagger-line--2 font-display text-[clamp(2rem,8.2vw,3.625rem)] font-medium tracking-[-0.035em] leading-[1.06] text-white">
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
                    className="btn-sweep btn-sweep--dark cursor-pointer flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-full border-white/25 bg-black/35 backdrop-blur-md"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next hero photograph"
                    onClick={() => cycleSlide(1)}
                    className="btn-sweep btn-sweep--dark cursor-pointer flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-full border-white/25 bg-black/35 backdrop-blur-md"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Asymmetric Editorial Intro + Full-Width Apple Booking Pill Dock */}
      <div
        ref={introBlockRef}
        className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12 pt-8 pb-14 sm:pt-14 sm:pb-20 will-change-transform"
      >
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(1.75rem,6vw,2.75rem)] font-medium tracking-[-0.035em] leading-[1.1] text-[#111315] max-w-[19ch]">
              Sixty-four quiet rooms for{" "}
              <span className="font-editorial italic font-normal text-[1.08em] tracking-[-0.015em]">
                unhurried
              </span>{" "}
              city stays.
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-3.5 sm:gap-4 lg:pb-1">
            <p className="text-sm sm:text-base leading-relaxed text-[#5E646E] max-w-[52ch]">
              Brushed smoked oak, honed travertine, and triple-glazed glass
              steps from the riverfront galleries. Direct reservations include
              conservatory breakfast and thermal bath access.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] text-[#787F8A]">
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
