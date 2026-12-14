"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AryanMark } from "./AryanMark";

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onOpenReserve: () => void;
  onCopyEmail: () => void;
}

export function Footer({ onOpenReserve, onCopyEmail }: FooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const wordmarkRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (wordmarkRef.current) {
          gsap.fromTo(
            wordmarkRef.current,
            { y: 72, scale: 0.88, opacity: 0.12 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: footerRef.current,
                start: "top 82%",
                end: "bottom bottom",
                scrub: true,
              },
            }
          );
        }
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="px-2 sm:px-4 pb-2 sm:pb-4 bg-white">
      <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#0E1012] text-white pt-14 sm:pt-24 pb-7 sm:pb-8 px-5 sm:px-12 lg:px-16">
        <div className="mx-auto max-w-[1280px]">
          {/* Reference-2 Top CTA Headline */}
          <div className="flex flex-col items-center text-center pb-16 border-b border-white/10">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">
              42 Mercer Avenue &middot; Riverfront District
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.035em] leading-[1.06] text-white max-w-2xl">
              Discover a Stay You&apos;ll Never{" "}
              <span className="font-editorial italic font-normal text-[1.12em] tracking-[-0.015em]">
                Want to Leave
              </span>
              .
            </h2>
            <button
              type="button"
              onClick={onOpenReserve}
              className="btn-sweep btn-sweep--hero-light cursor-pointer mt-8 rounded-full px-7 py-3 text-xs font-medium"
            >
              <span>Reserve Your Stay</span>
            </button>
          </div>

          {/* Minimalist 4-Column Directory */}
          <div className="grid grid-cols-2 gap-8 sm:gap-10 py-12 sm:py-14 lg:grid-cols-4 text-xs">
            <div className="col-span-2 lg:col-span-1">
              <div className="inline-flex items-center gap-2.5 text-white">
                <AryanMark className="h-7 w-7" />
                <p className="text-base font-semibold tracking-[-0.02em] text-white">
                  Aryan{" "}
                  <span className="font-editorial italic font-normal text-lg opacity-85">
                    Hotel
                  </span>
                </p>
              </div>
              <p className="mt-3 leading-relaxed text-white/55 max-w-[28ch]">
                42 Mercer Avenue, Riverfront District. Sixty-four rooms, thermal
                baths, and The Conservatory.
              </p>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-white/75">
                <li>
                  <a
                    href="#spaces"
                    className="nav-link-underline inline-block hover:text-white transition-colors"
                  >
                    Spaces
                  </a>
                </li>
                <li>
                  <a
                    href="#rooms"
                    className="nav-link-underline inline-block hover:text-white transition-colors"
                  >
                    Rooms &amp; Suites
                  </a>
                </li>
                <li>
                  <a
                    href="#amenities"
                    className="nav-link-underline inline-block hover:text-white transition-colors"
                  >
                    Amenities
                  </a>
                </li>
                <li>
                  <a
                    href="#sanctuary"
                    className="nav-link-underline inline-block hover:text-white transition-colors"
                  >
                    The Sanctuary
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="nav-link-underline inline-block hover:text-white transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">
                Hours
              </p>
              <ul className="mt-4 space-y-2.5 text-white/75">
                <li>Check-In: From 3:00 PM</li>
                <li>Check-Out: Until 12:00 PM</li>
                <li>Conservatory: 7:00 AM – 10:30 PM</li>
                <li>Thermal Pool: 6:00 AM – 11:00 PM</li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">
                Direct Desk
              </p>
              <ul className="mt-4 space-y-2.5 text-white/75">
                <li>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="nav-link-underline cursor-pointer hover:text-white transition-colors text-left"
                  >
                    concierge@aryanhotel.com
                  </button>
                </li>
                <li className="tabular-nums">+1 (212) 555-0194</li>
                <li className="text-white/45">24-hour arrival concierge</li>
              </ul>
            </div>
          </div>

          {/* Reference-2 Giant Full-Width Closing Wordmark with Scrubbed Rise */}
          <div
            aria-hidden="true"
            className="select-none pt-4 pb-2 text-center overflow-hidden"
          >
            <span
              ref={wordmarkRef}
              className="block text-[clamp(4.5rem,20vw,16.5rem)] font-semibold leading-[0.82] tracking-[-0.05em] text-white will-change-transform"
            >
              Aryan
            </span>
          </div>

          {/* Bottom Legal & Designed by Voyager Colophon */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-white/50">
            <p>&copy; 2026 Aryan Hotel. All rights reserved.</p>

            <div className="flex items-center gap-2.5 text-white/75">
              <span className="text-[10px] uppercase tracking-[0.16em]">
                Designed by
              </span>
              <Image
                src="/brand/voyager-white.svg"
                alt="Voyager"
                width={96}
                height={30}
                unoptimized
                className="h-5 w-auto opacity-95 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
