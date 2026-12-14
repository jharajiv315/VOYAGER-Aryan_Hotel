"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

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
      setScrolled(window.scrollY > window.innerHeight * 0.65);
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
      } ${scrolled ? "pt-3 px-4 sm:px-6" : "pt-6 px-6 sm:px-10"}`}
    >
      <div
        className={`mx-auto flex max-w-[1360px] items-center justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "rounded-full border border-[#E6E8EB] bg-white/88 px-5 py-2.5 text-[#111315] shadow-soft backdrop-blur-md"
            : "px-3 py-2 text-white"
        }`}
      >
        {/* Minimalist Dual-Type Wordmark */}
        <a
          href="#top"
          className="group inline-flex items-baseline gap-1.5 text-base sm:text-[18px] tracking-[-0.03em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111315] rounded-full px-1"
        >
          <span className="font-semibold">Aryan</span>
          <span className="font-editorial italic text-[20px] sm:text-[22px] font-normal opacity-85 transition-opacity duration-200 group-hover:opacity-100">
            Hotel
          </span>
        </a>

        {/* Clean center navigation with underline-draw hover */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link-underline text-xs font-medium tracking-[-0.01em] transition-colors duration-200 ${
                scrolled
                  ? "text-[#5E646E] hover:text-[#111315]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Pill Reserve CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenReserve}
            className={`btn-sweep cursor-pointer rounded-full px-4 py-2 text-xs font-medium tracking-[-0.01em] ${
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
            className={`md:hidden cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              scrolled
                ? "border-[#E6E8EB] text-[#111315] hover:bg-[#F5F5F7]"
                : "border-white/25 text-white hover:bg-white/10"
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

      {/* Mobile Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen ? "max-h-80 opacity-100 mt-2" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="rounded-2xl border border-[#E6E8EB] bg-white p-3 text-[#111315] shadow-elevated"
        >
          <ul className="flex flex-col divide-y divide-[#E6E8EB]">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-3 text-xs font-medium text-[#111315] hover:text-[#5E646E] transition-colors"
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
