"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/hotel";
import { BookingDock } from "./BookingDock";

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
  const activeSlide = HERO_SLIDES[slideIdx];

  const cycleSlide = (dir: -1 | 1) => {
    setSlideIdx(
      (prev) => (prev + dir + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  return (
    <section id="top" className="bg-[#FAF8F5] text-[#1C1816]">
      {/* Airy Apple-Clean Split Hero with Smoked Walnut & Cognac Accents */}
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B5E3C]">
                42 Mercer Avenue &middot; Riverfront District
              </p>
              <h1 className="mt-4 font-editorial text-[clamp(2.6rem,5vw,4.5rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#1C1816]">
                A quiet house of{" "}
                <span className="italic text-[#8B5E3C]">
                  limestone &amp; oak
                </span>
                .
              </h1>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#635850] max-w-[40ch]">
                Sixty-four private rooms and suites steps from the riverfront
                galleries. Direct reservations include conservatory breakfast and
                thermal bath access.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onQuickReserve}
                className="btn-sweep btn-sweep--dark cursor-pointer rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em]"
              >
                <span>Reserve a Stay</span>
              </button>
              <a
                href="#rooms"
                className="inline-flex items-center gap-2 border-b border-[#2C211B]/25 pb-1 text-xs font-medium uppercase tracking-[0.12em] text-[#2C211B] transition-colors duration-200 hover:border-[#8B5E3C] hover:text-[#8B5E3C]"
              >
                Explore Rooms
              </a>
            </div>
            <p className="mt-4 text-xs text-[#635850]">
              Free cancellation up to 48 hrs before check-in &middot; Zero booking fees.
            </p>

            <div className="mt-10 pt-6 border-t border-[#2C211B]/12 flex items-center justify-between text-xs text-[#635850]">
              <span>{activeSlide.caption}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous hero photograph"
                  onClick={() => cycleSlide(-1)}
                  className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-full border border-[#2C211B]/20 text-[#2C211B] transition-colors hover:border-[#8B5E3C] hover:text-[#8B5E3C]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next hero photograph"
                  onClick={() => cycleSlide(1)}
                  className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-full border border-[#2C211B]/20 text-[#2C211B] transition-colors hover:border-[#8B5E3C] hover:text-[#8B5E3C]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Unboxed Architectural Photography */}
          <div className="lg:col-span-7">
            <div className="relative h-[380px] sm:h-[520px] lg:h-[600px] w-full overflow-hidden rounded-2xl bg-[#F2ECE4]">
              {HERO_SLIDES.map((slide, idx) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    idx === slideIdx ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Soft Sand Booking Strip */}
      <div className="bg-[#F2ECE4] text-[#1C1816] border-y border-[#2C211B]/10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12 py-8 sm:py-10">
          <BookingDock
            searchQuery={searchQuery}
            onChangeSearch={onChangeSearch}
            onQuickReserve={onQuickReserve}
          />
        </div>
      </div>
    </section>
  );
}
