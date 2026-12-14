"use client";

import React from "react";
import Image from "next/image";
import { AryanMark } from "./AryanMark";

interface FooterProps {
  onOpenReserve: () => void;
  onCopyEmail: () => void;
}

export function Footer({ onOpenReserve, onCopyEmail }: FooterProps) {
  return (
    <footer className="bg-[#221914] text-[#FAF8F5] pt-16 sm:pt-24 pb-8 px-4 sm:px-8 lg:px-12 border-t border-white/10">
      <div className="mx-auto max-w-[1360px]">
        {/* Top Reservation CTA */}
        <div className="flex flex-col items-center text-center pb-14 border-b border-white/10">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C89D7C]">
            42 Mercer Avenue &middot; Riverfront District
          </p>
          <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.02em] leading-[1.08] text-[#FAF8F5] max-w-2xl">
            Discover a stay you&apos;ll never{" "}
            <span className="italic text-[#E5CEB9]">want to leave</span>.
          </h2>
          <button
            type="button"
            onClick={onOpenReserve}
            className="cursor-pointer mt-8 rounded-full bg-[#C89D7C] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#221914] transition-colors duration-200 hover:bg-[#D8B394]"
          >
            Reserve Your Stay
          </button>
        </div>

        {/* 4-Column Architectural Directory */}
        <div className="grid grid-cols-2 gap-8 sm:gap-10 py-12 sm:py-14 lg:grid-cols-4 text-xs">
          <div className="col-span-2 lg:col-span-1">
            <div className="inline-flex items-center gap-2.5 text-[#FAF8F5]">
              <AryanMark className="h-7 w-7 text-[#C89D7C]" />
              <p className="text-base font-semibold tracking-[-0.02em]">
                Aryan{" "}
                <span className="font-editorial italic font-normal text-lg text-[#E5CEB9]">
                  Hotel
                </span>
              </p>
            </div>
            <p className="mt-4 max-w-[28ch] leading-relaxed text-[#B8B2A6]">
              42 Mercer Avenue, Riverfront District. Direct bookings include
              conservatory breakfast and thermal bath access.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#C89D7C]">
              Property
            </p>
            <ul className="mt-4 space-y-2.5 text-[#D8D2C7]">
              <li>
                <a
                  href="#spaces"
                  className="hover:text-[#C89D7C] transition-colors"
                >
                  Spaces
                </a>
              </li>
              <li>
                <a
                  href="#rooms"
                  className="hover:text-[#C89D7C] transition-colors"
                >
                  Rooms &amp; Suites
                </a>
              </li>
              <li>
                <a
                  href="#amenities"
                  className="hover:text-[#C89D7C] transition-colors"
                >
                  Amenities
                </a>
              </li>
              <li>
                <a
                  href="#sanctuary"
                  className="hover:text-[#C89D7C] transition-colors"
                >
                  Thermal Sanctuary
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="hover:text-[#C89D7C] transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#C89D7C]">
              Hours
            </p>
            <ul className="mt-4 space-y-2.5 text-[#D8D2C7]">
              <li>Check-In: From 3:00 PM</li>
              <li>Check-Out: Until 12:00 PM</li>
              <li>Conservatory: 7:00 AM – 10:30 PM</li>
              <li>Thermal Pool: 6:00 AM – 11:00 PM</li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#C89D7C]">
              Direct Desk
            </p>
            <ul className="mt-4 space-y-2.5 text-[#D8D2C7]">
              <li>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="cursor-pointer hover:text-[#C89D7C] transition-colors text-left"
                >
                  concierge@aryanhotel.com
                </button>
              </li>
              <li className="tabular-nums">+1 (212) 555-0194</li>
              <li className="text-[#827A70]">24-hour arrival concierge</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Designed by Voyager Colophon */}
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-[#B8B2A6]">
          <p>&copy; 2026 Aryan Hotel. All rights reserved.</p>

          <div className="flex items-center gap-2.5 text-[#D8D2C7]">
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
    </footer>
  );
}
