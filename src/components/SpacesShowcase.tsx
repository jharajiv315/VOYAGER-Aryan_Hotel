"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SpacesShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const imageParallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (copyRef.current) {
          gsap.fromTo(
            copyRef.current,
            { y: 14, opacity: 0.01 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        if (imageParallaxRef.current) {
          gsap.fromTo(
            imageParallaxRef.current,
            { yPercent: -3, scale: 1.03 },
            {
              yPercent: 3,
              scale: 1.03,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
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
    <section
      ref={sectionRef}
      className="bg-[#111111] py-12 sm:py-20 lg:py-[112px] border-t border-[#2E2C29]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-16">
        {/* Asymmetric 40% Text / 60% Borderless Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          <div ref={copyRef} className="lg:col-span-5 will-change-transform">
            <h2 className="font-editorial text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#F2EFE9]">
              Heritage defined by stillness.
            </h2>
            <p className="mt-6 max-w-[52ch] text-[15px] sm:text-[16px] leading-[1.65] text-[#9E9A93]">
              Overlooking the quiet sweep of South Mumbai&apos;s waterfront,
              Aryan Hotel marries hand-dressed Deccan basalt and weathered
              teakwood with architectural restraint. A still sanctuary above the
              harbour, away from the city&apos;s pace.
            </p>
            <div className="mt-8">
              <a href="#stays" className="link-arrow">
                <span>Explore Suites</span>
                <span className="link-arrow-glyph" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="group relative aspect-[16/10] w-full overflow-hidden bg-[#181817]">
              <div
                ref={imageParallaxRef}
                className="absolute inset-0 will-change-transform"
              >
                <Image
                  src="/images/hero-lobby.jpg"
                  alt="Seafront Pavilion interior suite in South Mumbai at twilight"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="suite-image-zoom object-cover"
                />
              </div>
            </div>
            <p className="mt-3 text-[12px] tracking-[0.02em] text-[#6B6760]">
              Seafront Pavilion &mdash; Courtyard Level, Colaba
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
