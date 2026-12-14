"use client";

import React from "react";
import Image from "next/image";

const GALLERY_SPACES = [
  {
    src: "/images/story-2.jpg",
    alt: "The Conservatory limestone arches and smoked oak dining tables",
    eyebrow: "East Courtyard · 7:00 AM – 10:30 PM",
    title: "The Conservatory Dining Room",
    caption:
      "Wood-fired seasonal breakfast, midday plates, and evening cellar service beneath a skylit limestone vault.",
  },
  {
    src: "/images/hero-lobby.jpg",
    alt: "Quiet reception gallery with travertine desk and warm architectural light",
    eyebrow: "Ground Floor · 24 Hours",
    title: "The Arrival Gallery",
    caption:
      "A calm residential foyer in honed travertine and brushed smoked oak, with private check-in.",
  },
  {
    src: "/images/sanctuary-pool.jpg",
    alt: "25-meter heated basalt indoor lap pool",
    eyebrow: "Lower Level · 6:00 AM – 11:00 PM",
    title: "Thermal Baths & Basalt Pool",
    caption:
      "Heated 25-meter basalt lap pool, cedar dry sauna, eucalyptus steam room, and cold plunge.",
  },
];

export function SpacesShowcase() {
  return (
    <section id="spaces" className="bg-[#F5EFE6] py-16 sm:py-24 text-[#1B1917]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#1B1917]/12">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9C5C3E]">
              Architecture &amp; Light
            </p>
            <h2 className="mt-2.5 font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.02em] text-[#1B1917]">
              Quiet spaces across{" "}
              <span className="italic text-[#9C5C3E]">ten floors</span>.
            </h2>
          </div>
          <p className="text-sm text-[#5C564E] max-w-[38ch]">
            Built around a skylit limestone courtyard so every room stays bright
            by day and silent at night.
          </p>
        </div>

        {/* Clean Unboxed Editorial Grid (Zero Cards, Zero Scroll-Scrub) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Primary Feature Photograph */}
          <div className="lg:col-span-7">
            <div className="relative h-[340px] sm:h-[480px] w-full overflow-hidden bg-[#E5DCCB]">
              <Image
                src={GALLERY_SPACES[0].src}
                alt={GALLERY_SPACES[0].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 pt-4 border-t border-[#1B1917]/12">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9C5C3E]">
                {GALLERY_SPACES[0].eyebrow}
              </p>
              <h3 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-normal text-[#1B1917]">
                {GALLERY_SPACES[0].title}
              </h3>
              <p className="mt-2 text-sm text-[#5C564E] max-w-[52ch]">
                {GALLERY_SPACES[0].caption}
              </p>
            </div>
          </div>

          {/* Secondary Editorial Stack */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            {GALLERY_SPACES.slice(1).map((space) => (
              <div key={space.title}>
                <div className="relative h-[220px] sm:h-[240px] w-full overflow-hidden bg-[#E5DCCB]">
                  <Image
                    src={space.src}
                    alt={space.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3.5 pt-3 border-t border-[#1B1917]/12">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9C5C3E]">
                    {space.eyebrow}
                  </p>
                  <h3 className="mt-1 font-editorial text-xl sm:text-2xl font-normal text-[#1B1917]">
                    {space.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C564E]">
                    {space.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
