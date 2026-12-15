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
    <header className="sticky top-0 z-40 h-[72px] w-full border-b border-[#E4DFD6] bg-[#F9F7F3]/92 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-5 sm:px-10 lg:px-16">
        {/* Left: Contemporary Sans-Serif Brand Wordmark */}
        <a
          href="#top"
          className="font-display-sans text-[15px] sm:text-[16px] font-medium uppercase tracking-[0.18em] text-[#1A1918] transition-opacity duration-200 hover:opacity-75 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#1A1918] focus-visible:outline-offset-4"
        >
          ARYAN HOTEL
        </a>

        {/* Center: 4 Clean Navigation Links with Subtle Underline Animation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-9 lg:gap-10"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-item-link text-[13px] font-normal tracking-[0.02em] text-[#64605A] transition-colors duration-200 hover:text-[#1A1918] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#1A1918] focus-visible:outline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Refined Reserve CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          <button
            type="button"
            onClick={onOpenReserve}
            className="cursor-pointer rounded-[6px] border border-[#C7C0B4] bg-white px-4 sm:px-5 py-2 text-[12px] sm:text-[13px] font-medium tracking-[0.015em] text-[#182922] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1px] hover:border-[#182922] hover:bg-[#182922] hover:text-[#F9F7F3] active:translate-y-0 active:scale-[0.985] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#182922] focus-visible:outline-offset-2"
          >
            Reserve
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#E4DFD6] bg-white text-[#1A1918] transition-colors duration-200 hover:border-[#1A1918] active:scale-[0.97]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Ultra-Thin Deep Forest Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-[#182922]/75 will-change-transform"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Smooth Warm White Mobile Drawer */}
      <div
        className={`md:hidden overflow-hidden border-b border-[#E4DFD6] bg-[#F9F7F3] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0 border-b-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="px-5 py-3">
          <ul className="flex flex-col divide-y divide-[#E4DFD6]">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3.5 text-[14px] font-medium text-[#64605A] transition-colors hover:text-[#1A1918]"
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
