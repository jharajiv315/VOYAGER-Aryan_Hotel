"use client";

import React from "react";
import Image from "next/image";

interface FooterProps {
  onOpenReserve: () => void;
  onCopyEmail: () => void;
}

export function Footer({ onOpenReserve, onCopyEmail }: FooterProps) {
  return (
    <footer className="border-t border-[#2E2C29] bg-[#111111] text-[#F2EFE9]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 pb-10 sm:pb-14 border-b border-[#2E2C29]">
          {/* Editorial Property Note */}
          <div className="lg:col-span-5">
            <p className="font-editorial text-[18px] font-normal uppercase tracking-[0.14em] text-[#F2EFE9]">
              ARYAN HOTEL
            </p>
            <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.65] text-[#9E9A93]">
              Apollo Bunder, Colaba, Mumbai. Hand-dressed Deccan basalt and
              weathered teakwood overlooking the harbour.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenReserve}
                className="btn-primary-bone cursor-pointer"
              >
                Reserve a Stay
              </button>
            </div>
          </div>

          {/* 3 Clean Hairline Directory Columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10 text-[13px]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.06em] text-[#6B6760]">
                The Property
              </p>
              <ul className="mt-4 space-y-3 text-[#9E9A93]">
                <li>
                  <a
                    href="#stays"
                    className="transition-colors duration-300 hover:text-[#F2EFE9]"
                  >
                    Suites &amp; Pavilions
                  </a>
                </li>
                <li>
                  <a
                    href="#dining"
                    className="transition-colors duration-300 hover:text-[#F2EFE9]"
                  >
                    Dining
                  </a>
                </li>
                <li>
                  <a
                    href="#spa"
                    className="transition-colors duration-300 hover:text-[#F2EFE9]"
                  >
                    Stone Baths &amp; Spa
                  </a>
                </li>
                <li>
                  <a
                    href="#experiences"
                    className="transition-colors duration-300 hover:text-[#F2EFE9]"
                  >
                    Experiences
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.06em] text-[#6B6760]">
                Stay Information
              </p>
              <ul className="mt-4 space-y-3 text-[#9E9A93] tabular-nums">
                <li>Check-in: 2:00 PM</li>
                <li>Check-out: 12:00 PM</li>
                <li>Veranda Table: 7:00 AM – 11:00 PM</li>
                <li>Stone Baths: 6:30 AM – 10:00 PM</li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.06em] text-[#6B6760]">
                Reservations Desk
              </p>
              <ul className="mt-4 space-y-3 text-[#9E9A93]">
                <li>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="cursor-pointer text-left transition-colors duration-300 hover:text-[#F2EFE9]"
                  >
                    concierge@aryanhotel.in
                  </button>
                </li>
                <li className="tabular-nums">+91 22 5550 0148</li>
                <li className="text-[#6B6760]">
                  Apollo Bunder, Colaba, Mumbai 400001
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#6B6760]">
          <p>&copy; 2026 Aryan Hotel, Mumbai. All rights reserved.</p>

          <div className="flex items-center gap-3.5 text-[#F2EFE9]/85">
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
