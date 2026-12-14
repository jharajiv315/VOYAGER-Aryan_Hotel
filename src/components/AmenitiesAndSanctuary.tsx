"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { AMENITIES, SANCTUARY_GALLERY } from "@/data/hotel";

export function AmenitiesAndSanctuary() {
  const [tourOpen, setTourOpen] = useState(false);
  const [tourClosing, setTourClosing] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);

  const openTour = () => {
    setTourClosing(false);
    setTourOpen(true);
  };

  const closeTour = () => {
    setTourOpen(false);
    setTourClosing(true);
    setTimeout(() => setTourClosing(false), 160);
  };

  useEffect(() => {
    if (!tourOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeTour();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tourOpen]);

  const activeTour = SANCTUARY_GALLERY[tourIndex];

  return (
    <div className="bg-[#FAF8F5]">
      {/* Hairline Architectural Amenities Index */}
      <section id="amenities" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B5E3C]">
                In-House Access
              </p>

              <h2 className="mt-2.5 font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.12] text-[#1C1816]">
                Included with{" "}
                <span className="italic text-[#8B5E3C]">every stay</span>.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#635850] max-w-[34ch]">
                Every facility inside Aryan Hotel is restricted to resident
                guests so spaces stay calm throughout the day.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#1C1816]/12 border-y border-[#1C1816]/12">
              {AMENITIES.map((item, idx) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 py-5 px-2 transition-colors duration-200 hover:bg-[#FAF8F5]/45"
                >
                  <div className="sm:col-span-5 flex items-baseline justify-between sm:justify-start gap-3">
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-medium text-[#8B5E3C] tabular-nums">
                        0{idx + 1}
                      </span>
                      <h3 className="text-base sm:text-lg font-medium tracking-[-0.015em] text-[#1C1816]">
                        {item.title}
                      </h3>
                    </div>
                    <span className="sm:hidden text-[11px] font-medium text-[#635850] tabular-nums shrink-0">
                      {item.hours}
                    </span>
                  </div>
                  <p className="sm:col-span-5 pl-7 sm:pl-0 text-xs sm:text-sm leading-relaxed text-[#635850]">
                    {item.detail}
                  </p>
                  <div className="hidden sm:block sm:col-span-2 sm:text-right text-xs font-medium text-[#635850] tabular-nums self-center">
                    {item.hours}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Architectural Sanctuary Showcase */}
      <section id="sanctuary">
        <div className="relative w-full min-h-[440px] sm:min-h-[540px] lg:min-h-[580px] overflow-hidden bg-[#2C211B] flex items-end">
          <div className="absolute inset-0">
            <Image
              src="/images/sanctuary-pool.jpg"
              alt="Aryan Hotel 25-meter heated basalt indoor lap pool"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#2C211B]/90 via-[#2C211B]/35 to-[#2C211B]/25"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col sm:flex-row sm:items-end justify-between gap-6 px-4 sm:px-8 lg:px-12 py-10 sm:py-14 text-[#FAF8F5]">
            <div className="max-w-xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C89D7C]">
                Level B1 &middot; Resident Guests Only
              </p>
              <h2 className="mt-2.5 font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.02em] leading-[1.08]">
                The Subterranean Pool &amp;{" "}
                <span className="italic text-[#E5CEB9]">Thermal Baths</span>.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#D8D2C7] font-light max-w-md leading-relaxed">
                A 25-meter basalt lap pool kept at 28&deg;C alongside cedar dry
                saunas and cold plunges, open 6:00 AM to 11:00 PM.
              </p>
            </div>

            <button
              type="button"
              onClick={openTour}
              aria-label="Open architectural photo walkthrough"
              className="cursor-pointer self-start sm:self-auto shrink-0 inline-flex items-center gap-3 rounded-full bg-[#C89D7C] pl-2.5 pr-6 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#2C211B] transition-colors duration-200 hover:bg-[#D8B394]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2C211B] text-[#FAF8F5]">
                <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
              </span>
              <span>Architectural Tour</span>
            </button>
          </div>
        </div>
      </section>

      {/* Architectural Tour Modal */}
      {(tourOpen || tourClosing) && (
        <div
          className={`t-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#221914]/80 p-4 sm:p-6 backdrop-blur-sm ${
            tourOpen ? "is-open" : ""
          } ${tourClosing ? "is-closing" : ""}`}
          onClick={closeTour}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Architectural tour of Aryan Hotel"
            onClick={(e) => e.stopPropagation()}
            className={`t-modal relative w-full max-w-4xl overflow-hidden border border-white/15 bg-[#2C211B] text-[#FAF8F5] shadow-elevated ${
              tourOpen ? "is-open" : ""
            } ${tourClosing ? "is-closing" : ""}`}
          >
            <button
              type="button"
              aria-label="Close architectural tour"
              onClick={closeTour}
              className="cursor-pointer absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white/85 hover:bg-black hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-[#221914]">
              <Image
                src={activeTour.image}
                alt={activeTour.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C211B] via-transparent to-transparent" />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 p-6 sm:p-8">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#C89D7C]">
                  {activeTour.label} &middot; {activeTour.hours}
                </p>
                <h3 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-normal text-[#FAF8F5]">
                  {activeTour.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#D8D2C7] max-w-xl leading-relaxed">
                  {activeTour.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous architectural space"
                  onClick={() =>
                    setTourIndex(
                      (i) =>
                        (i - 1 + SANCTUARY_GALLERY.length) %
                        SANCTUARY_GALLERY.length
                    )
                  }
                  className="cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#FAF8F5] hover:border-[#C89D7C] hover:text-[#C89D7C] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="px-2 text-xs font-medium text-[#D8D2C7] tabular-nums">
                  0{tourIndex + 1} / 0{SANCTUARY_GALLERY.length}
                </span>
                <button
                  type="button"
                  aria-label="Next architectural space"
                  onClick={() =>
                    setTourIndex((i) => (i + 1) % SANCTUARY_GALLERY.length)
                  }
                  className="cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#FAF8F5] hover:border-[#C89D7C] hover:text-[#C89D7C] transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
