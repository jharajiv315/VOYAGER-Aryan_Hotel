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
              yPercent: 5,
              scale: 1.03,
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
              y: -12,
              opacity: 0.3,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "15% top",
                end: "80% top",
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
    <section ref={sectionRef} id="top" className="bg-[#F9F7F3] pb-6 lg:pb-12">
      {/* Twilight Architectural Photography — Compact on Mobile, 76vh Editorial Frame on Desktop */}
      <div className="relative h-[46svh] min-h-[300px] max-h-[420px] sm:h-[54svh] sm:max-h-[480px] lg:h-[76vh] lg:min-h-[580px] lg:max-h-[780px] w-full flex flex-col justify-end overflow-hidden bg-[#ECE7DF]">
        <div className="hero-media-reveal absolute inset-0">
          <div
            ref={bgMediaRef}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src="/images/hero-suite.jpg"
              alt="Aryan Hotel sandstone terrace overlooking the Arabian Sea in South Mumbai"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Soft bottom-left scrim purely for crisp legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1A1918]/72 via-[#1A1918]/18 to-transparent"
        />

        {/* Subtle Top-Right Waterfront Coordinate Line on Desktop */}
        <div className="hidden lg:flex relative z-10 mx-auto w-full max-w-[1360px] px-16 pt-8 justify-between items-center text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F4]/85">
          <span>Apollo Bunder Waterfront</span>
          <span>38 Private Pavilions &amp; Suites</span>
        </div>

        {/* Editorial Headline */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-10 lg:px-16 pb-6 sm:pb-8 lg:pb-24 mt-auto">
          <div ref={headlineRef} className="hero-copy-reveal max-w-3xl will-change-transform">
            <h1 className="font-display-sans text-[clamp(2.35rem,5.2vw,4.65rem)] font-light leading-[1.06] tracking-[-0.035em] text-[#FAF8F4]">
              Quiet mornings by the water.
            </h1>
            <p className="mt-3 text-[14px] sm:text-[15px] font-normal tracking-[0.02em] text-[#FAF8F4]/90">
              Aryan Hotel &middot; Apollo Bunder, Mumbai
            </p>
          </div>
        </div>
      </div>

      {/* Elevated Pure White Booking Bar — Flush Below Photo on Mobile, Straddling Bottom Horizon on Desktop */}
      <div className="relative z-20 mx-auto w-full max-w-[1360px] px-5 sm:px-10 lg:px-16 pt-5 pb-4 lg:pt-0 lg:pb-0 lg:-mt-14">
        <BookingDock
          searchQuery={searchQuery}
          onChangeSearch={onChangeSearch}
          onQuickReserve={onQuickReserve}
        />
      </div>
    </section>
  );
}
