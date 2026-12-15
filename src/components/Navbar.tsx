"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenReserve: () => void;
}

const NAV_LINKS = [
  { label: "Stays", href: "#stays" },
  { label: "Dining", href: "#dining" },
  { label: "Spa", href: "#spa" },
  { label: "Experiences", href: "#experiences" },
];

export function Navbar({ onOpenReserve }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 h-[72px] w-full border-b border-[#2E2C29] bg-[#111111]">
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-5 sm:px-10 lg:px-16">
        {/* Left: Uppercase Serif Brand Wordmark */}
        <a
          href="#top"
          className="font-editorial text-[17px] sm:text-[18px] font-normal uppercase tracking-[0.14em] text-[#F2EFE9] transition-opacity duration-300 hover:opacity-80 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#F2EFE9] focus-visible:outline-offset-4"
        >
          ARYAN HOTEL
        </a>

        {/* Center: 4 Quiet Sans-Serif Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-9 lg:gap-10"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-normal tracking-[0.02em] text-[#9E9A93] transition-colors duration-300 hover:text-[#F2EFE9] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#F2EFE9] focus-visible:outline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Thin-Bordered Reserve Button */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          <button
            type="button"
            onClick={onOpenReserve}
            className="cursor-pointer rounded-[6px] border border-[#4A4640] bg-[#F2EFE9]/[0.04] px-3.5 sm:px-5 py-2 text-[12px] sm:text-[13px] font-medium tracking-[0.015em] text-[#F2EFE9] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1px] hover:border-[#F2EFE9] hover:bg-[#F2EFE9]/[0.1] active:translate-y-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#F2EFE9] focus-visible:outline-offset-2"
          >
            Reserve
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#2E2C29] text-[#F2EFE9] transition-all duration-250 hover:border-[#F2EFE9] active:scale-[0.97]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Ultra-Thin Apple Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] origin-left bg-[#F2EFE9]/55 will-change-transform"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Flat Single-Column Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-b border-[#2E2C29] bg-[#111111] px-5 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#2E2C29]">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3.5 text-[14px] text-[#9E9A93] transition-colors hover:text-[#F2EFE9]"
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
