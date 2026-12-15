"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookingDock } from "./BookingDock";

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
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgMediaRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (bgMediaRef.current) {
          gsap.fromTo(
            bgMediaRef.current,
            { yPercent: 0, scale: 1 },
            {
              yPercent: 7,
              scale: 1.035,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (headlineRef.current) {
          gsap.fromTo(
            headlineRef.current,
            { y: 0, opacity: 1 },
            {
              y: -16,
              opacity: 0.2,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "10% top",
                end: "75% top",
                scrub: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="top" className="bg-[#111111] lg:pb-12">
      {/* Twilight Architectural Photograph — Compact Framing on Phone, 78vh Full-Bleed on Desktop */}
      <div className="relative h-[46svh] min-h-[300px] max-h-[420px] sm:h-[54svh] sm:max-h-[480px] lg:h-[78vh] lg:min-h-[620px] lg:max-h-[840px] w-full flex flex-col justify-end overflow-hidden bg-[#111111]">
        <div
          ref={bgMediaRef}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/images/hero-suite.jpg"
            alt="Aryan Hotel twilight sandstone terrace overlooking the Arabian Sea in South Mumbai"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Subtle bottom-left vignette purely for legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/30 to-[#111111]/25"
        />

        {/* Editorial Headline */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-10 lg:px-16 pb-6 sm:pb-8 lg:pb-36">
          <div
            ref={headlineRef}
            className="max-w-2xl will-change-transform"
          >
            <h1 className="font-editorial text-[clamp(2.1rem,5.2vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#F2EFE9]">
              Quiet evenings by the water.
            </h1>
            <p className="mt-2.5 text-[14px] sm:text-[15px] font-normal tracking-[0.02em] text-[#F2EFE9]/85">
              Aryan Hotel, Mumbai
            </p>
          </div>
        </div>
      </div>

      {/* Inline Availability Bar — Flush Below Photo on Mobile, Overlapping Bottom Horizon on Desktop */}
      <div className="relative z-20 mx-auto w-full max-w-[1360px] px-5 sm:px-10 lg:px-16 pt-5 pb-8 lg:pt-0 lg:pb-0 lg:-mt-28">
        <BookingDock
          searchQuery={searchQuery}
          onChangeSearch={onChangeSearch}
          onQuickReserve={onQuickReserve}
        />
      </div>
    </section>
  );
}
