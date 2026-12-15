"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCES } from "@/data/hotel";

gsap.registerPlugin(ScrollTrigger);

export function AmenitiesAndSanctuary() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const spaImageRef = useRef<HTMLDivElement | null>(null);

  const diningItems = EXPERIENCES.filter((e) => e.section === "Dining");
  const spaItems = EXPERIENCES.filter((e) => e.section === "Spa");
  const experienceItems = EXPERIENCES.filter(
    (e) => e.section === "Experiences"
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (spaImageRef.current) {
          gsap.fromTo(
            spaImageRef.current,
            { yPercent: -3.5, scale: 1.04 },
            {
              yPercent: 3.5,
              scale: 1.04,
              ease: "none",
              scrollTrigger: {
                trigger: "#experiences",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="bg-[#111111]">
      {/* Dining, Spa & Experiences Hairline Directory */}
      <section
        id="dining"
        className="py-12 sm:py-20 lg:py-28 border-t border-[#2E2C29]"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="font-editorial text-[clamp(2rem,3.4vw,2.8rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#F2EFE9]">
                Dining &amp; Sanctuary
              </h2>
              <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.65] text-[#9E9A93]">
                Every table, thermal bath, and harbour sail is reserved
                exclusively for in-house guests.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#2E2C29] border-y border-[#2E2C29]">
              {[...diningItems, ...spaItems].map((item) => (
                <div
                  key={item.id}
                  id={item.section === "Spa" ? "spa" : undefined}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 py-6 transition-colors duration-300 hover:bg-[#1F1E1C] px-2"
                >
                  <div className="sm:col-span-4">
                    <p className="text-[11px] uppercase tracking-[0.04em] text-[#6B6760]">
                      {item.section}
                    </p>
                    <h3 className="mt-1 font-editorial text-[20px] font-normal text-[#F2EFE9]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="sm:col-span-5 text-[14px] leading-[1.6] text-[#9E9A93]">
                    {item.detail}
                  </p>

                  <div className="sm:col-span-3 sm:text-right text-[12px] text-[#9E9A93] tabular-nums self-start sm:self-center">
                    {item.schedule}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Borderless Twilight Sanctuary Split */}
      <section
        id="experiences"
        className="py-12 sm:py-20 lg:py-28 border-t border-[#2E2C29]"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="group relative aspect-[16/9] w-full overflow-hidden bg-[#181817]">
                <div
                  ref={spaImageRef}
                  className="absolute inset-0 will-change-transform"
                >
                  <Image
                    src="/images/sanctuary-pool.jpg"
                    alt="Subterranean Deccan basalt stone baths illuminated softly at night"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="suite-image-zoom object-cover"
                  />
                </div>
              </div>
              <p className="mt-3 text-[12px] text-[#6B6760]">
                Subterranean Stone Baths &mdash; Resident Hours 6:30 AM to
                10:00 PM
              </p>
            </div>

            <div className="lg:col-span-5">
              <h2 className="font-editorial text-[clamp(2rem,3.4vw,2.8rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#F2EFE9]">
                Water, stone &amp; unhurried time.
              </h2>
              <div className="mt-8 divide-y divide-[#2E2C29] border-y border-[#2E2C29]">
                {experienceItems.map((exp) => (
                  <div key={exp.id} className="py-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-editorial text-[20px] font-normal text-[#F2EFE9]">
                        {exp.title}
                      </h3>
                      <span className="text-[12px] text-[#9E9A93] tabular-nums shrink-0">
                        {exp.schedule}
                      </span>
                    </div>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#9E9A93]">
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
