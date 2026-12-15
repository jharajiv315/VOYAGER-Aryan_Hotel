"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SpacesShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const imageDepthRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (copyRef.current) {
          gsap.fromTo(
            copyRef.current,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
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

        if (mediaRef.current) {
          gsap.fromTo(
            mediaRef.current,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              delay: 0.08,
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

        if (imageDepthRef.current) {
          gsap.fromTo(
            imageDepthRef.current,
            { yPercent: -2.5, scale: 1.03 },
            {
              yPercent: 2.5,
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
      className="bg-[#F9F7F3] py-14 sm:py-22 lg:py-28 border-t border-[#E4DFD6]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-16">
        {/* Asymmetric 40% Text / 60% Architectural Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          <div ref={copyRef} className="lg:col-span-5 will-change-transform">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E714F]">
              Apollo Bunder &middot; Colaba
            </p>
            <h2 className="mt-3 font-display-sans text-[clamp(1.85rem,3.3vw,2.75rem)] font-light leading-[1.12] tracking-[-0.025em] text-[#1A1918]">
              Heritage defined by stillness.
            </h2>
            <p className="mt-5 max-w-[50ch] text-[15px] sm:text-[16px] leading-[1.65] text-[#64605A]">
              Overlooking the quiet sweep of South Mumbai&apos;s waterfront,
              Aryan Hotel marries hand-dressed Deccan basalt and weathered
              teakwood with architectural restraint. A still sanctuary above the
              harbour, away from the city&apos;s pace.
            </p>
            <div className="mt-7">
              <a href="#stays" className="link-arrow">
                <span>Explore Suites</span>
                <span className="link-arrow-glyph" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            </div>
          </div>

          <div ref={mediaRef} className="lg:col-span-7 will-change-transform">
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#ECE7DF]">
              <div
                ref={imageDepthRef}
                className="absolute inset-0 will-change-transform"
              >
                <Image
                  src="/images/hero-lobby.jpg"
                  alt="Seafront Pavilion interior suite in South Mumbai"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="suite-image-zoom object-cover"
                />
              </div>
            </div>
            <p className="mt-3 text-[12px] tracking-[0.02em] text-[#8F8A82]">
              Seafront Pavilion &mdash; Courtyard Level, Colaba
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
