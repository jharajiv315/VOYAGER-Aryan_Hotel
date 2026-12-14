"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/hotel";
import { LearnMoreButton } from "./LearnMoreLink";
import { BookingDock } from "./BookingDock";
import { GeneratedBlock } from "./GenerateEffects";

gsap.registerPlugin(ScrollTrigger);

export interface SearchQuery {
  checkIn: string;
  checkOut: string;
  guests: number;
}

interface HeroSectionProps {
  searchQuery: SearchQuery;
  onChangeSearch: (next: SearchQuery) => void;
  onQuickReserve: () => void;
}

export function HeroSection({
  searchQuery,
  onChangeSearch,
  onQuickReserve,
}: HeroSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const activeSlide = HERO_SLIDES[slideIdx];

  const cycleSlide = (dir: -1 | 1) => {
    setSlideIdx(
      (prev) => (prev + dir + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  return (
    <section ref={sectionRef} id="top" className="bg-[#F4EFE6]">
      <div className="flex w-full items-center justify-center">
        <div className="w-full">
          <div className="relative h-[78svh] min-h-[480px] max-h-[820px] sm:h-[86svh] w-full overflow-hidden bg-[#1E2B24]">
            {/* Architectural Background Photography */}
            <div className="absolute inset-0">
              <div className="absolute inset-0">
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
            </div>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#1E2B24]/35 via-transparent to-[#1E2B24]/80"
            />

            {/* Foreground Bottom Hero Copy & Controls */}
            <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-10 lg:p-14">
              <div className="t-stagger is-shown flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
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

                <div className="t-stagger-line t-stagger-line--3 shrink-0">
                  <div className="flex flex-nowrap items-center gap-2.5 sm:gap-3">
                    <LearnMoreButton
                      label="Explore Rooms"
                      href="#rooms"
                      variant="light"
                      className="shrink-0 whitespace-nowrap !px-5 sm:!px-6 !py-2.5 sm:!py-3"
                    />
                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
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
        </div>
      </div>

      {/* Asymmetric Editorial Intro + Full-Width Apple Booking Pill Dock */}
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12 pt-8 pb-14 sm:pt-14 sm:pb-20">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <GeneratedBlock
              trigger="visible"
              options={{
                variant: "text",
                duration: 1650,
                fadeDelay: 60,
                fade: 90,
                fadeStagger: 45,
                fadeBy: "word",
                particles: true,
              }}
            >
              <h2 className="traced-heading font-display text-[clamp(1.75rem,6vw,2.75rem)] font-medium tracking-[-0.035em] leading-[1.1] text-[#1B1917] max-w-[19ch]">
                Sixty-four quiet rooms for{" "}
                <span className="font-editorial italic font-normal text-[1.08em] tracking-[-0.015em]">
                  unhurried
                </span>{" "}
                city stays.
              </h2>
            </GeneratedBlock>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-3.5 sm:gap-4 lg:pb-1">
            <p className="text-sm sm:text-base leading-relaxed text-[#5C564E] max-w-[52ch]">
              Brushed smoked oak, honed travertine, and triple-glazed glass
              steps from the riverfront galleries. Direct reservations include
              conservatory breakfast and thermal bath access.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] text-[#827A70]">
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
