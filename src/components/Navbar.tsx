"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AryanMark } from "./AryanMark";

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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 h-[72px] w-full border-b transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? "border-[#E4DFD6] bg-[#F9F7F3]/92 backdrop-blur-xl shadow-[0_6px_24px_rgba(24,41,34,0.04)]"
          : "border-[#E4DFD6]/80 bg-[#F9F7F3]"
      }`}
    >
      <div className="mx-auto flex md:grid md:grid-cols-[1fr_auto_1fr] h-full max-w-[1360px] items-center justify-between px-5 sm:px-10 lg:px-16">
        {/* Left: Minimalist Archway Monogram + Sans-Serif Brand Wordmark */}
        <a
          href="#top"
          className="group justify-self-start inline-flex items-center gap-2.5 text-[#1A1918] transition-opacity duration-200 hover:opacity-80 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#182922] focus-visible:outline-offset-4"
        >
          <AryanMark className="h-[22px] w-[22px] text-[#182922] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
          <span className="font-display-sans text-[14px] sm:text-[15px] font-medium uppercase tracking-[0.2em]">
            ARYAN HOTEL
          </span>
        </a>

        {/* Center: Optically Centered Navigation Links with Muted Bronze Underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex justify-self-center items-center gap-9 lg:gap-11"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-item-link text-[12.5px] font-medium tracking-[0.04em] text-[#64605A] transition-colors duration-200 hover:text-[#182922] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#182922] focus-visible:outline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Refined Deep Forest Reserve CTA + Mobile Menu Toggle */}
        <div className="justify-self-end flex items-center gap-2.5 sm:gap-4">
          <button
            type="button"
            onClick={onOpenReserve}
            className="cursor-pointer rounded-[6px] border border-[#182922]/25 bg-white px-4 sm:px-5 py-2 text-[12px] sm:text-[13px] font-medium tracking-[0.02em] text-[#182922] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1px] hover:border-[#182922] hover:bg-[#182922] hover:text-[#F9F7F3] active:translate-y-0 active:scale-[0.985] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#182922] focus-visible:outline-offset-2"
          >
            Reserve
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#E4DFD6] bg-white text-[#1A1918] transition-colors duration-200 hover:border-[#182922] active:scale-[0.97]"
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
                  className="block py-3.5 text-[14px] font-medium text-[#64605A] transition-colors hover:text-[#182922]"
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
