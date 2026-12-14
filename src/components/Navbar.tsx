"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AryanMark } from "./AryanMark";

interface NavbarProps {
  visible: boolean;
  onOpenReserve: () => void;
}

const NAV_LINKS = [
  { label: "Spaces", href: "#spaces" },
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Sanctuary", href: "#sanctuary" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar({ visible, onOpenReserve }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.55);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 -translate-y-2 pointer-events-none"
      } ${scrolled ? "pt-3 px-3 sm:px-6" : "pt-4 px-3.5 sm:pt-6 sm:px-10"}`}
    >
      <div
        className={`mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "liquid-glass-nav max-w-[920px] rounded-full px-3.5 sm:px-5 py-2 text-[#111315]"
            : "max-w-[1360px] rounded-full border border-transparent px-2.5 sm:px-3 py-2 text-white"
        }`}
      >
        {/* Minimalist Architectural Mark + Dual-Type Wordmark */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2 sm:gap-2.5 text-[15px] sm:text-[18px] tracking-[-0.03em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111315] rounded-full px-1 py-0.5 shrink-0"
        >
          <AryanMark className="h-6 w-6 sm:h-7 sm:w-7 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
          <span className="inline-flex items-baseline gap-1 sm:gap-1.5">
            <span className="font-semibold">Aryan</span>
            <span className="font-editorial italic text-[18px] sm:text-[22px] font-normal opacity-85 transition-opacity duration-200 group-hover:opacity-100">
              Hotel
            </span>
          </span>
        </a>

        {/* Clean Center Navigation with Translucent Pill Hover */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1.5"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-[-0.01em] transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                scrolled
                  ? "text-[#2A2E35] hover:bg-[#111315]/[0.06] hover:text-[#111315]"
                  : "text-white/85 hover:bg-white/15 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Pill Reserve CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenReserve}
            className={`btn-sweep cursor-pointer rounded-full px-3.5 sm:px-4.5 py-1.5 sm:py-2 text-xs font-medium tracking-[-0.01em] ${
              scrolled
                ? "btn-sweep--dark"
                : "btn-sweep--hero-light"
            }`}
          >
            <span>Reserve</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className={`md:hidden cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
              scrolled
                ? "border-[#111315]/12 bg-white/50 text-[#111315] hover:bg-white/85"
                : "border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
            }`}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Liquid Glass Mobile Drawer */}
      <div
        className={`md:hidden mx-auto max-w-[920px] overflow-hidden transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen ? "max-h-80 opacity-100 mt-2.5" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="liquid-glass-panel rounded-3xl p-2.5 text-[#111315]"
        >
          <ul className="flex flex-col divide-y divide-[#111315]/[0.06]">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-xs font-medium text-[#111315] hover:bg-[#111315]/[0.05] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
