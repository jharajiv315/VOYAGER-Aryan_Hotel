"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { AMENITIES, SANCTUARY_GALLERY } from "@/data/hotel";

gsap.registerPlugin(ScrollTrigger);

const AMENITY_PREVIEW_IMAGES: Record<string, { src: string; alt: string }> = {
  wifi: {
    src: "/images/room-deluxe.jpg",
    alt: "Monolithic travertine desk with dedicated 10 Gbps fiber",
  },
  parking: {
    src: "/images/hero-lobby.jpg",
    alt: "Courtyard arrival and travertine lounge",
  },
  dining: {
    src: "/images/story-2.jpg",
    alt: "The Conservatory skylit limestone dining room",
  },
  spa: {
    src: "/images/room-corner.jpg",
    alt: "Honed limestone bath and soaking stone vessel",
  },
  fitness: {
    src: "/images/room-atelier.jpg",
    alt: "Private movement and wellness studio suite",
  },
  pool: {
    src: "/images/sanctuary-pool.jpg",
    alt: "25-meter heated basalt indoor lap pool",
  },
};

export function AmenitiesAndSanctuary() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const sanctuaryCardRef = useRef<HTMLDivElement | null>(null);
  const poolBgRef = useRef<HTMLDivElement | null>(null);
  const previewWrapRef = useRef<HTMLDivElement | null>(null);

  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);
  const rotToRef = useRef<gsap.QuickToFunc | null>(null);
  const lastClientXRef = useRef<number>(0);
  const rotResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [hoveredAmenityId, setHoveredAmenityId] = useState<string | null>(null);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourClosing, setTourClosing] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);

  // Initialize silky 120fps mouse-sticky quickTo tracking on fine-pointer devices
  useEffect(() => {
    const el = previewWrapRef.current;
    if (!el) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    xToRef.current = gsap.quickTo(el, "x", { duration: 0.36, ease: "power3.out" });
    yToRef.current = gsap.quickTo(el, "y", { duration: 0.36, ease: "power3.out" });
    rotToRef.current = gsap.quickTo(el, "rotation", { duration: 0.42, ease: "power3.out" });

    return () => {
      if (rotResetTimerRef.current) clearTimeout(rotResetTimerRef.current);
      xToRef.current = null;
      yToRef.current = null;
      rotToRef.current = null;
    };
  }, []);

  const getClampedCoords = (clientX: number, clientY: number) => {
    const cardW = 228;
    const cardH = 160;
    const tx = Math.min(clientX + 26, window.innerWidth - cardW - 20);
    const ty = Math.max(16, Math.min(clientY - cardH * 0.55, window.innerHeight - cardH - 20));
    return { tx, ty };
  };

  const handleListMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = previewWrapRef.current;
    if (!el || !xToRef.current) return;
    const { tx, ty } = getClampedCoords(e.clientX, e.clientY);
    lastClientXRef.current = e.clientX;
    gsap.set(el, { x: tx, y: ty, rotation: 0 });
  };

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!xToRef.current || !yToRef.current) return;
    const { tx, ty } = getClampedCoords(e.clientX, e.clientY);
    const dx = e.clientX - lastClientXRef.current;
    lastClientXRef.current = e.clientX;
    const tilt = Math.max(-2.5, Math.min(2.5, dx * 0.14));

    xToRef.current(tx);
    yToRef.current(ty);
    rotToRef.current?.(tilt);

    if (rotResetTimerRef.current) clearTimeout(rotResetTimerRef.current);
    rotResetTimerRef.current = setTimeout(() => {
      rotToRef.current?.(0);
    }, 90);
  };

  const handleListMouseLeave = () => {
    setHoveredAmenityId(null);
    rotToRef.current?.(0);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".amenity-row",
          { opacity: 0.01, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.04,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: ".amenities-list",
              start: "top 94%",
              once: true,
            },
          }
        );

        if (sanctuaryCardRef.current) {
          gsap.fromTo(
            sanctuaryCardRef.current,
            { scale: 0.92, y: 44, opacity: 0.45 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "#sanctuary",
                start: "top 92%",
                end: "top 36%",
                scrub: true,
              },
            }
          );
        }

        if (poolBgRef.current) {
          gsap.fromTo(
            poolBgRef.current,
            { scale: 1.15, yPercent: -6 },
            {
              scale: 1.0,
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: "#sanctuary",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const openTour = () => {
    setTourClosing(false);
    setTourOpen(true);
  };

  const closeTour = () => {
    setTourOpen(false);
    setTourClosing(true);
    setTimeout(() => setTourClosing(false), 160);
  };

  useEffect(() => {
    if (!tourOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeTour();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tourOpen]);

  const activeTour = SANCTUARY_GALLERY[tourIndex];

  return (
    <div ref={rootRef} className="bg-white">
      {/* Hairline Architectural Amenities Index */}
      <section id="amenities" className="py-14 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#787F8A]">
                In-House Access
              </p>

              <h2 className="mt-2.5 text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-[#111315]">
                Included with{" "}
                <span className="font-editorial italic font-normal text-[1.12em] tracking-[-0.015em]">
                  every stay
                </span>
                .
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5E646E] max-w-[34ch]">
                Every facility inside Aryan Hotel is restricted to resident
                guests so spaces stay calm throughout the day.
              </p>
            </div>

            <div
              className="amenities-list lg:col-span-8 divide-y divide-[#E6E8EB] border-y border-[#E6E8EB]"
              onMouseEnter={handleListMouseEnter}
              onMouseMove={handleListMouseMove}
              onMouseLeave={handleListMouseLeave}
            >
              {AMENITIES.map((item, idx) => (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredAmenityId(item.id)}
                  className="amenity-row group grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 py-4.5 sm:py-5 px-2.5 sm:px-3 rounded-xl transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#F5F5F7]/85"
                >
                  <div className="sm:col-span-5 flex items-baseline justify-between sm:justify-start gap-3">
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-medium text-[#787F8A] tabular-nums transition-colors duration-200 group-hover:text-[#111315]">
                        0{idx + 1}
                      </span>
                      <h3 className="text-base sm:text-lg font-medium tracking-[-0.015em] text-[#111315] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                        {item.title}
                      </h3>
                    </div>
                    <span className="sm:hidden text-[11px] font-medium text-[#787F8A] tabular-nums shrink-0">
                      {item.hours}
                    </span>
                  </div>
                  <p className="sm:col-span-5 pl-7 sm:pl-0 text-xs sm:text-sm leading-relaxed text-[#5E646E]">
                    {item.detail}
                  </p>
                  <div className="hidden sm:block sm:col-span-2 sm:text-right text-xs font-medium text-[#787F8A] tabular-nums self-center transition-colors duration-200 group-hover:text-[#111315]">
                    {item.hours}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Cursor-Sticky Amenity Image Preview (Desktop Fine Pointer) */}
        <div
          ref={previewWrapRef}
          aria-hidden="true"
          className="hidden lg:block fixed top-0 left-0 z-40 pointer-events-none will-change-transform"
        >
          <div
            className={`relative h-[160px] w-[228px] overflow-hidden rounded-2xl bg-[#0E1012] shadow-elevated ring-1 ring-white/30 will-change-[transform,opacity] ${
              hoveredAmenityId
                ? "opacity-100 scale-100 transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                : "opacity-0 scale-[0.92] transition-[opacity,transform] duration-[150ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            }`}
          >
            {AMENITIES.map((item, idx) => {
              const media = AMENITY_PREVIEW_IMAGES[item.id];
              const active = hoveredAmenityId === item.id;
              if (!media) return null;
              return (
                <div
                  key={item.id}
                  className={`absolute inset-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active ? "opacity-100 scale-100" : "opacity-0 scale-[1.05]"
                  }`}
                >
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    sizes="228px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1012]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-medium text-white">
                    <span className="truncate">{item.title}</span>
                    <span className="ml-2 text-white/70 tabular-nums">0{idx + 1}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inset Rounded Sanctuary Showcase */}
      <section id="sanctuary" className="px-2.5 sm:px-6 pb-14 sm:pb-28">
        <div
          ref={sanctuaryCardRef}
          className="group relative mx-auto max-w-[1360px] min-h-[420px] sm:min-h-[540px] lg:min-h-[560px] overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#0E1012] flex items-end shadow-soft transition-shadow duration-500 hover:shadow-elevated will-change-transform"
        >
          <div ref={poolBgRef} className="absolute inset-0 will-change-transform">
            <Image
              src="/images/sanctuary-pool.jpg"
              alt="Aryan Hotel 25-meter heated basalt indoor lap pool"
              fill
              sizes="(max-width: 1408px) calc(100vw - 48px), 1360px"
              className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0E1012]/90 via-[#0E1012]/35 to-[#0E1012]/25"
          />

          <div className="relative z-10 flex w-full flex-col sm:flex-row sm:items-end justify-between gap-6 p-6 sm:p-12 lg:p-14 text-white">
            <div className="max-w-xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/70">
                Level B1 &middot; Resident Guests Only
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08]">
                The Subterranean Pool &amp;{" "}
                <span className="font-editorial italic font-normal text-[1.1em] tracking-[-0.015em]">
                  Thermal Baths
                </span>
                .
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/75 font-light max-w-md leading-relaxed">
                A 25-meter basalt lap pool kept at 28&deg;C alongside cedar dry
                saunas and cold plunges, open 6:00 AM to 11:00 PM.
              </p>
            </div>

            <button
              type="button"
              onClick={openTour}
              aria-label="Open architectural photo walkthrough"
              className="btn-sweep btn-sweep--hero-light cursor-pointer group/btn self-start sm:self-auto shrink-0 inline-flex items-center gap-3 rounded-full pl-2.5 pr-5 py-2 text-xs font-medium"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111315] text-white transition-all duration-300 group-hover/btn:bg-white group-hover/btn:text-[#111315] group-hover/btn:scale-105">
                <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
              </span>
              <span>Architectural Tour</span>
            </button>
          </div>
        </div>
      </section>

      {/* Architectural Tour Modal (Transitions.dev 06-modal) */}
      {(tourOpen || tourClosing) && (
        <div
          className={`t-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0E1012]/75 p-4 sm:p-6 backdrop-blur-sm ${
            tourOpen ? "is-open" : ""
          } ${tourClosing ? "is-closing" : ""}`}
          onClick={closeTour}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Architectural tour of Aryan Hotel"
            onClick={(e) => e.stopPropagation()}
            className={`t-modal relative w-full max-w-4xl overflow-hidden rounded-[24px] border border-white/15 bg-[#141619] text-white shadow-elevated ${
              tourOpen ? "is-open" : ""
            } ${tourClosing ? "is-closing" : ""}`}
          >
            <button
              type="button"
              aria-label="Close architectural tour"
              onClick={closeTour}
              className="cursor-pointer absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white/80 hover:bg-black hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-[#0E1012]">
              <Image
                src={activeTour.image}
                alt={activeTour.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141619] via-transparent to-transparent" />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 p-6 sm:p-8">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/60">
                  {activeTour.label} &middot; {activeTour.hours}
                </p>
                <h3 className="mt-1.5 text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white">
                  {activeTour.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-white/75 max-w-xl leading-relaxed">
                  {activeTour.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous architectural space"
                  onClick={() =>
                    setTourIndex(
                      (i) =>
                        (i - 1 + SANCTUARY_GALLERY.length) %
                        SANCTUARY_GALLERY.length
                    )
                  }
                  className="cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="px-2 text-xs font-medium text-white/70 tabular-nums">
                  0{tourIndex + 1} / 0{SANCTUARY_GALLERY.length}
                </span>
                <button
                  type="button"
                  aria-label="Next architectural space"
                  onClick={() =>
                    setTourIndex((i) => (i + 1) % SANCTUARY_GALLERY.length)
                  }
                  className="cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
