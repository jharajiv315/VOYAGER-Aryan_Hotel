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
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      } ${
        scrolled
          ? "bg-[#FAF8F5]/88 backdrop-blur-xl border-b border-[#2C211B]/10"
          : "bg-[#FAF8F5] border-b border-[#2C211B]/8"
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-[1360px] items-center justify-between px-4 sm:px-8 lg:px-12 text-[#1C1816]">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[16px] sm:text-[18px] tracking-[-0.02em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5E3C] shrink-0"
        >
          <AryanMark className="h-6 w-6 sm:h-7 sm:w-7 text-[#8B5E3C]" />
          <span className="inline-flex items-baseline gap-1.5">
            <span className="font-semibold tracking-[-0.02em] text-[#1C1816]">
              Aryan
            </span>
            <span className="font-editorial italic text-[20px] sm:text-[22px] font-normal text-[#8B5E3C]">
              Hotel
            </span>
          </span>
        </a>

        {/* Desktop Editorial Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.14em] text-[#635850] transition-colors duration-200 hover:text-[#2C211B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Direct Reservation CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenReserve}
            className="btn-sweep btn-sweep--dark cursor-pointer rounded-full px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em]"
          >
            <span>Reserve</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#2C211B]/15 text-[#1C1816] transition-colors hover:border-[#8B5E3C]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Frosted Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#2C211B]/10 bg-[#FAF8F5]/95 backdrop-blur-xl px-4 py-4 text-[#1C1816]"
        >
          <ul className="flex flex-col divide-y divide-[#2C211B]/10">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#635850] hover:text-[#2C211B]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
