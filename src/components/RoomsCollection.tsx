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
            { y: 14, opacity: 0.01 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [filter]);

  return (
    <section
      ref={sectionRef}
      id="stays"
      className="bg-[#111111] py-12 sm:py-20 lg:py-28 border-t border-[#2E2C29]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-16">
        {/* Page / Section Header */}
        <h2 className="font-editorial text-[clamp(2.25rem,4vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#F2EFE9]">
          Suites &amp; Pavilions
        </h2>

        {/* Inline Summary & Filter Bar */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-[#2E2C29] py-4">
          <p className="text-[13px] text-[#9E9A93] tabular-nums">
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
                  className={`cursor-pointer pb-1.5 text-[13px] transition-colors duration-300 border-b ${
                    active
                      ? "border-[#F2EFE9] text-[#F2EFE9] font-medium"
                      : "border-transparent text-[#9E9A93] hover:text-[#F2EFE9]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Horizontal Suite Rows (NO Card Grid) */}
        <div className="divide-y divide-[#2E2C29] border-b border-[#2E2C29]">
          {filteredSuites.map((suite) => (
            <article
              key={suite.id}
              className="suite-row-reveal group grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 py-8 sm:py-12 lg:py-14 items-center"
            >
              {/* Left 50% (6 cols): Borderless 16:10 Photography */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#181817]">
                  <Image
                    src={suite.image}
                    alt={suite.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="suite-image-zoom object-cover"
                  />
                </div>
              </div>

              {/* Right 50% (6 cols): Details, Tabular Pricing, Sharp Actions */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <h3 className="font-editorial text-[28px] sm:text-[34px] font-normal leading-[1.12] tracking-[-0.02em] text-[#F2EFE9]">
                  {suite.name}
                </h3>

                <p className="mt-2.5 text-[12px] tracking-[0.04em] text-[#9E9A93] tabular-nums">
                  {suite.specLine}
                </p>

                <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.65] text-[#9E9A93]">
                  {suite.description}
                </p>

                <div className="mt-7 flex items-baseline gap-2.5">
                  <span className="text-[22px] sm:text-[24px] font-medium tracking-[-0.01em] text-[#F2EFE9] tabular-nums">
                    {formatInr(suite.pricePerNightInr)} / night
                  </span>
                  <span className="text-[12px] text-[#6B6760]">
                    (excl. taxes)
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-7">
                  <button
                    type="button"
                    onClick={() => onBookRoom(suite)}
                    className="btn-primary-bone cursor-pointer"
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
