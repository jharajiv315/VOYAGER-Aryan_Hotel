"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onOpenReserve: () => void;
  onCopyEmail: () => void;
}

export function Footer({ onOpenReserve, onCopyEmail }: FooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".footer-reveal",
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 92%",
              once: true,
            },
          }
        );
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="border-t border-[#2A3E35] bg-[#182922] text-[#F9F7F3]"
    >
      <div className="footer-reveal mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 pb-10 sm:pb-14 border-b border-[#2A3E35]">
          {/* Editorial Property Note */}
          <div className="lg:col-span-5">
            <p className="font-display-sans text-[16px] font-medium uppercase tracking-[0.18em] text-[#F9F7F3]">
              ARYAN HOTEL
            </p>
            <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.65] text-[#C9C3B8]">
              Apollo Bunder, Colaba, Mumbai. Hand-dressed Deccan basalt and
              weathered teakwood overlooking the harbour.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenReserve}
                className="cursor-pointer rounded-[6px] border border-[#F9F7F3] bg-[#F9F7F3] px-[26px] py-[13px] text-[13px] font-medium tracking-[0.015em] text-[#182922] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1px] hover:bg-white active:translate-y-0 active:scale-[0.985] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#F9F7F3] focus-visible:outline-offset-3"
              >
                Reserve a Stay
              </button>
            </div>
          </div>

          {/* 3 Clean Hairline Directory Columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10 text-[13px]">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#C8B9A4]">
                The Property
              </p>
              <ul className="mt-4 space-y-3 text-[#C9C3B8]">
                <li>
                  <a
                    href="#stays"
                    className="transition-colors duration-200 hover:text-[#F9F7F3]"
                  >
                    Suites &amp; Pavilions
                  </a>
                </li>
                <li>
                  <a
                    href="#dining"
                    className="transition-colors duration-200 hover:text-[#F9F7F3]"
                  >
                    Dining
                  </a>
                </li>
                <li>
                  <a
                    href="#spa"
                    className="transition-colors duration-200 hover:text-[#F9F7F3]"
                  >
                    Stone Baths &amp; Spa
                  </a>
                </li>
                <li>
                  <a
                    href="#experiences"
                    className="transition-colors duration-200 hover:text-[#F9F7F3]"
                  >
                    Experiences
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#C8B9A4]">
                Stay Information
              </p>
              <ul className="mt-4 space-y-3 text-[#C9C3B8] tabular-nums">
                <li>Check-in: 2:00 PM</li>
                <li>Check-out: 12:00 PM</li>
                <li>Veranda Table: 7:00 AM – 11:00 PM</li>
                <li>Stone Baths: 6:30 AM – 10:00 PM</li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#C8B9A4]">
                Reservations Desk
              </p>
              <ul className="mt-4 space-y-3 text-[#C9C3B8]">
                <li>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="cursor-pointer text-left transition-colors duration-200 hover:text-[#F9F7F3]"
                  >
                    concierge@aryanhotel.in
                  </button>
                </li>
                <li className="tabular-nums">+91 22 5550 0148</li>
                <li className="text-[#9AA7A0]">
                  Apollo Bunder, Colaba, Mumbai 400001
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#9AA7A0]">
          <p>&copy; 2026 Aryan Hotel, Mumbai. All rights reserved.</p>

          <div className="flex items-center gap-3.5 text-[#F9F7F3]/90">
            <span className="text-[12px] uppercase tracking-[0.1em]">
              Designed by VOYAGER
            </span>
            <Image
              src="/brand/voyager-white.svg"
              alt="Voyager"
              width={120}
              height={36}
              unoptimized
              className="h-7 sm:h-8 w-auto opacity-95"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
