"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SUITES, SuiteFilter, SuiteType, formatInr } from "@/data/hotel";
import type { SearchQuery } from "./HeroSection";
import { formatShortDate } from "./BookingDock";

gsap.registerPlugin(ScrollTrigger);

interface RoomsCollectionProps {
  searchQuery: SearchQuery;
  onBookRoom: (suite: SuiteType) => void;
  onViewRoom: (suite: SuiteType) => void;
}

const FILTERS: { id: SuiteFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "sea-view", label: "Sea View" },
  { id: "courtyard", label: "Courtyard" },
];

export function RoomsCollection({
  searchQuery,
  onBookRoom,
  onViewRoom,
}: RoomsCollectionProps) {
  const [filter, setFilter] = useState<SuiteFilter>("all");
  const sectionRef = useRef<HTMLElement | null>(null);

  const filteredSuites = useMemo(() => {
    if (filter === "all") return SUITES;
    return SUITES.filter((s) => s.category === filter);
  }, [filter]);

  const nightCount = useMemo(() => {
    const start = new Date(searchQuery.checkIn);
    const end = new Date(searchQuery.checkOut);
    const diff = Math.round(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    );
    return Number.isFinite(diff) && diff > 0 ? diff : 1;
  }, [searchQuery.checkIn, searchQuery.checkOut]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".suite-row-reveal").forEach((row) => {
          gsap.fromTo(
            row,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: row,
                start: "top 90%",
                once: true,
              },
            }
          );

          const depthEl = row.querySelector<HTMLElement>(".suite-photo-depth");
          if (depthEl) {
            gsap.fromTo(
              depthEl,
              { yPercent: -2.5, scale: 1.03 },
              {
                yPercent: 2.5,
                scale: 1.03,
                ease: "none",
                scrollTrigger: {
                  trigger: row,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [filter]);

  return (
    <section
      ref={sectionRef}
      id="stays"
      className="bg-white py-14 sm:py-22 lg:py-28 border-t border-[#E4DFD6]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E714F]">
          Accommodations
        </p>
        <h2 className="mt-2.5 font-display-sans text-[clamp(2rem,3.6vw,3rem)] font-light leading-[1.1] tracking-[-0.025em] text-[#1A1918]">
          Suites &amp; Pavilions
        </h2>

        {/* Inline Summary & Filter Bar */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-[#E4DFD6] py-4">
          <p className="text-[13px] text-[#64605A] tabular-nums">
            {formatShortDate(searchQuery.checkIn)} &ndash;{" "}
            {formatShortDate(searchQuery.checkOut)} ({nightCount}{" "}
            {nightCount === 1 ? "Night" : "Nights"}) &middot;{" "}
            {searchQuery.guests}{" "}
            {searchQuery.guests === 1 ? "Adult" : "Adults"}
          </p>

          <div
            role="tablist"
            aria-label="Filter suites by view"
            className="flex items-center gap-7"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer pb-1.5 text-[13px] transition-all duration-200 border-b ${
                    active
                      ? "border-[#182922] text-[#182922] font-medium"
                      : "border-transparent text-[#64605A] hover:text-[#1A1918]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Horizontal Suite Rows */}
        <div className="divide-y divide-[#E4DFD6] border-b border-[#E4DFD6]">
          {filteredSuites.map((suite) => (
            <article
              key={suite.id}
              className="suite-row-reveal group grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 py-9 sm:py-12 lg:py-14 items-center"
            >
              {/* Left 50% (6 cols): 16:10 Photography */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#ECE7DF]">
                  <div className="suite-photo-depth absolute inset-0 will-change-transform">
                    <Image
                      src={suite.image}
                      alt={suite.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="suite-image-zoom object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Right 50% (6 cols): Details, Tabular Pricing, Crisp Actions */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <h3 className="font-display-sans text-[24px] sm:text-[28px] font-normal leading-[1.16] tracking-[-0.02em] text-[#1A1918]">
                  {suite.name}
                </h3>

                <p className="mt-2 text-[12px] tracking-[0.03em] text-[#8E714F] tabular-nums">
                  {suite.specLine}
                </p>

                <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.65] text-[#64605A]">
                  {suite.description}
                </p>

                <div className="mt-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[20px] sm:text-[22px] font-medium tracking-[-0.015em] text-[#1A1918] tabular-nums">
                      {formatInr(suite.pricePerNightInr)} / night
                    </span>
                    <span className="text-[12px] text-[#8F8A82]">
                      (excl. taxes)
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] text-[#64605A] tabular-nums">
                    {formatInr(suite.pricePerNightInr * nightCount)} total for{" "}
                    {nightCount} {nightCount === 1 ? "night" : "nights"} &middot;
                    excl. GST
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-7">
                  <button
                    type="button"
                    onClick={() => onBookRoom(suite)}
                    className="btn-primary-dark cursor-pointer"
                  >
                    Select Suite
                  </button>

                  <button
                    type="button"
                    onClick={() => onViewRoom(suite)}
                    className="link-arrow cursor-pointer"
                  >
                    <span>View Details</span>
                    <span className="link-arrow-glyph" aria-hidden="true">
                      &rarr;
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
