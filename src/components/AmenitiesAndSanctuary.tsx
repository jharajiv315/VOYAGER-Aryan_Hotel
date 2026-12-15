"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCES } from "@/data/hotel";

gsap.registerPlugin(ScrollTrigger);

export function AmenitiesAndSanctuary() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  const diningItems = EXPERIENCES.filter((e) => e.section === "Dining");
  const spaItems = EXPERIENCES.filter((e) => e.section === "Spa");
  const experienceItems = EXPERIENCES.filter(
    (e) => e.section === "Experiences"
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".section-reveal").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>(".editorial-photo-depth").forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -2.5, scale: 1.03 },
            {
              yPercent: 2.5,
              scale: 1.03,
              ease: "none",
              scrollTrigger: {
                trigger: img,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* Subtle Warm Grey Band: Dining & Sanctuary */}
      <section
        id="dining"
        className="bg-[#F2EFE9] py-14 sm:py-22 lg:py-28 border-t border-[#E4DFD6]"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-16">
          <div className="section-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
            <div className="lg:col-span-4 flex flex-col justify-between gap-8">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E714F]">
                  Culinary &amp; Wellness
                </p>
                <h2 className="mt-2.5 font-display-sans text-[clamp(1.85rem,3.2vw,2.6rem)] font-light leading-[1.12] tracking-[-0.025em] text-[#1A1918]">
                  Dining &amp; Sanctuary
                </h2>
                <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.65] text-[#64605A]">
                  Every table, thermal bath, and harbour sail is reserved
                  exclusively for in-house guests.
                </p>
              </div>

              <div>
                <div className="group relative aspect-[3/2] w-full overflow-hidden rounded-[4px] bg-[#E4DFD6]">
                  <div className="editorial-photo-depth absolute inset-0 will-change-transform">
                    <Image
                      src="/images/story-2.jpg"
                      alt="The Colaba Veranda Table sunlit stone dining arches"
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="suite-image-zoom object-cover"
                    />
                  </div>
                </div>
                <p className="mt-2.5 text-[12px] text-[#8F8A82]">
                  The Colaba Veranda Table &mdash; Morning Dining
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E4DFD6] border-y border-[#E4DFD6]">
              {[...diningItems, ...spaItems].map((item) => (
                <div
                  key={item.id}
                  id={item.section === "Spa" ? "spa" : undefined}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 py-6 px-3 transition-colors duration-200 hover:bg-[#F9F7F3]"
                >
                  <div className="sm:col-span-4">
                    <p className="text-[11px] uppercase tracking-[0.06em] text-[#8E714F]">
                      {item.section}
                    </p>
                    <h3 className="mt-1 font-display-sans text-[18px] font-medium tracking-[-0.015em] text-[#1A1918]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="sm:col-span-5 text-[14px] leading-[1.6] text-[#64605A]">
                    {item.detail}
                  </p>

                  <div className="sm:col-span-3 sm:text-right text-[12px] text-[#64605A] tabular-nums self-start sm:self-center">
                    {item.schedule}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Warm Ivory Sanctuary Photography & Experiences Split */}
      <section
        id="experiences"
        className="bg-[#F9F7F3] py-14 sm:py-22 lg:py-28 border-t border-[#E4DFD6]"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-16">
          <div className="section-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-[4px] bg-[#ECE7DF]">
                <div className="editorial-photo-depth absolute inset-0 will-change-transform">
                  <Image
                    src="/images/sanctuary-pool.jpg"
                    alt="Subterranean Deccan basalt stone baths illuminated softly"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="suite-image-zoom object-cover"
                  />
                </div>
              </div>
              <p className="mt-3 text-[12px] text-[#8F8A82]">
                Subterranean Stone Baths &mdash; Resident Hours 6:30 AM to
                10:00 PM
              </p>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E714F]">
                Private Curation
              </p>
              <h2 className="mt-2.5 font-display-sans text-[clamp(1.85rem,3.2vw,2.6rem)] font-light leading-[1.12] tracking-[-0.025em] text-[#1A1918]">
                Water, stone &amp; unhurried time.
              </h2>
              <div className="mt-8 divide-y divide-[#E4DFD6] border-y border-[#E4DFD6]">
                {experienceItems.map((exp) => (
                  <div key={exp.id} className="py-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display-sans text-[17px] font-medium tracking-[-0.015em] text-[#1A1918]">
                        {exp.title}
                      </h3>
                      <span className="text-[12px] text-[#8E714F] tabular-nums shrink-0">
                        {exp.schedule}
                      </span>
                    </div>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#64605A]">
                      {exp.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
