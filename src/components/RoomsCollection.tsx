"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  CigaretteOff,
  Coffee,
  Eye,
  Maximize2,
  Users,
} from "lucide-react";
import { ROOMS, RoomCategory, RoomType } from "@/data/hotel";
import { LearnMoreButton } from "./LearnMoreLink";
import { SubtleNumber } from "./SubtleNumber";
import { GeneratedBlock } from "./GenerateEffects";

gsap.registerPlugin(ScrollTrigger);

interface RoomsCollectionProps {
  onBookRoom: (room: RoomType) => void;
  onViewRoom: (room: RoomType) => void;
}

const TABS: { id: RoomCategory; label: string }[] = [
  { id: "all", label: "All Stays" },
  { id: "rooms", label: "Rooms" },
  { id: "suites", label: "Suites" },
  { id: "residence", label: "Residence" },
];

export function RoomsCollection({
  onBookRoom,
  onViewRoom,
}: RoomsCollectionProps) {
  const [category, setCategory] = useState<RoomCategory>("all");
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const photoParallaxRef = useRef<HTMLDivElement | null>(null);
  const tabBarRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLSpanElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const filteredRooms = useMemo(() => {
    if (category === "all") return ROOMS;
    return ROOMS.filter((r) => r.category === category);
  }, [category]);

  const safeIndex = activeIndex >= filteredRooms.length ? 0 : activeIndex;
  const activeRoom = filteredRooms[safeIndex] ?? ROOMS[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".rooms-card-shell",
          { opacity: 0.35, y: 48, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".rooms-card-shell",
              start: "top 95%",
              end: "top 45%",
              scrub: true,
            },
          }
        );

        if (photoParallaxRef.current) {
          gsap.fromTo(
            photoParallaxRef.current,
            { yPercent: -7, scale: 1.08 },
            {
              yPercent: 7,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".rooms-card-shell",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        gsap.fromTo(
          ".room-thumb-item",
          { opacity: 0.01, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.04,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: ".room-thumb-grid",
              start: "top 95%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const movePill = useCallback((cat: RoomCategory, animate: boolean) => {
    const pill = pillRef.current;
    const target = tabRefs.current[cat];
    if (!pill || !target) return;

    if (!animate) {
      const prev = pill.style.transition;
      pill.style.transition = "none";
      pill.style.transform = `translateX(${target.offsetLeft}px)`;
      pill.style.width = `${target.offsetWidth}px`;
      void pill.offsetWidth;
      pill.style.transition = prev;
    } else {
      pill.style.transform = `translateX(${target.offsetLeft}px)`;
      pill.style.width = `${target.offsetWidth}px`;
    }
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(() => movePill(category, false));
    const onResize = () => movePill(category, false);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [category, movePill]);

  const handleSelectTab = (nextCat: RoomCategory) => {
    setCategory(nextCat);
    setActiveIndex(0);
    movePill(nextCat, true);
  };

  const cycleRoom = (dir: -1 | 1) => {
    setActiveIndex(
      (prev) => (prev + dir + filteredRooms.length) % filteredRooms.length
    );
  };

  return (
    <section ref={sectionRef} id="rooms" className="bg-[#F5F5F7] py-14 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        {/* Header + Sliding Pill Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#787F8A]">
              Accommodations
            </p>
            <GeneratedBlock
              trigger="visible"
              options={{
                variant: "text",
                duration: 1650,
                fadeDelay: 60,
                fade: 90,
                fadeStagger: 45,
                fadeBy: "word",
                particles: true,
              }}
            >
              <h2 className="traced-heading mt-2 text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#111315]">
                Discover your{" "}
                <span className="font-editorial italic font-normal text-[1.08em] tracking-[-0.015em]">
                  ideal room
                </span>
                .
              </h2>
            </GeneratedBlock>
          </div>

          <div
            ref={tabBarRef}
            className="t-tabs max-w-full overflow-x-auto no-scrollbar self-start md:self-auto"
            role="tablist"
            aria-label="Room categories"
          >
            <span ref={pillRef} className="t-tabs-pill" aria-hidden="true" />
            {TABS.map((t) => (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[t.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={category === t.id}
                onClick={() => handleSelectTab(t.id)}
                className="t-tab text-xs font-medium tracking-[-0.01em]"
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Apple-Smooth Asymmetric Showcase Card */}
        <div className="rooms-card-shell mt-8 sm:mt-10 rounded-[24px] sm:rounded-[28px] bg-white p-3.5 sm:p-6 shadow-soft transition-shadow duration-500 hover:shadow-elevated">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-stretch">
            {/* Left Specs & Direct Booking (Below image on mobile, Left on desktop) */}
            <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-between p-1.5 sm:p-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.04em] text-[#5E646E]">
                    {activeRoom.floors} &middot; {activeRoom.view}
                  </span>
                  {filteredRooms.length > 1 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Previous room"
                        onClick={() => cycleRoom(-1)}
                        className="btn-sweep btn-sweep--light cursor-pointer flex h-8 w-8 items-center justify-center rounded-full"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next room"
                        onClick={() => cycleRoom(1)}
                        className="btn-sweep btn-sweep--light cursor-pointer flex h-8 w-8 items-center justify-center rounded-full"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Animated Rate + Smooth Cross-Blur Swap on Room Change */}
                <div className="mt-7 flex items-baseline gap-2">
                  <SubtleNumber
                    value={activeRoom.pricePerNight}
                    className="font-display text-4xl sm:text-[44px] font-medium tracking-[-0.035em] text-[#111315]"
                  />
                  <span className="text-xs font-medium text-[#787F8A]">
                    / night
                  </span>
                </div>

                <div key={activeRoom.id} className="room-swap-enter">
                  <h3 className="mt-2.5 text-2xl sm:text-[32px] font-medium tracking-[-0.025em] text-[#111315] leading-tight">
                    {activeRoom.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E646E]">
                    {activeRoom.description}
                  </p>

                  {/* Crisp Architectural Spec Grid */}
                  <div className="mt-7 grid grid-cols-1 min-[380px]:grid-cols-2 gap-x-5 gap-y-3.5 sm:gap-y-4 border-y border-[#ECEEF1] py-5 text-[13px] text-[#111315]">
                    <div className="flex items-center gap-2.5">
                      <Maximize2
                        className="h-3.5 w-3.5 shrink-0 text-[#787F8A]"
                        aria-hidden="true"
                      />
                      <span className="tabular-nums font-medium">
                        {activeRoom.sizeSqm} m&sup2;
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Eye
                        className="h-3.5 w-3.5 shrink-0 text-[#787F8A]"
                        aria-hidden="true"
                      />
                      <span>{activeRoom.view}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <BedDouble
                        className="h-3.5 w-3.5 shrink-0 text-[#787F8A]"
                        aria-hidden="true"
                      />
                      <span>{activeRoom.bed}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <CigaretteOff
                        className="h-3.5 w-3.5 shrink-0 text-[#787F8A]"
                        aria-hidden="true"
                      />
                      <span>{activeRoom.smoking}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Users
                        className="h-3.5 w-3.5 shrink-0 text-[#787F8A]"
                        aria-hidden="true"
                      />
                      <span>{activeRoom.occupancy}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Coffee
                        className="h-3.5 w-3.5 shrink-0 text-[#787F8A]"
                        aria-hidden="true"
                      />
                      <span>Breakfast {activeRoom.breakfast}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pill CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookRoom(activeRoom)}
                  className="btn-sweep btn-sweep--dark cursor-pointer rounded-full px-6 py-3 text-xs font-medium"
                >
                  <span>Book Now</span>
                </button>
                <LearnMoreButton
                  label="Room Details"
                  onClick={() => onViewRoom(activeRoom)}
                  variant="outline"
                />
              </div>
            </div>

            {/* Right Rounded High-Resolution Photograph with Scrubbed Parallax (First on mobile) */}
            <div className="order-1 lg:order-2 group lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[490px] overflow-hidden rounded-[18px] sm:rounded-[22px] bg-[#0E1012]">
              <div
                ref={photoParallaxRef}
                className="absolute -inset-y-6 inset-x-0 will-change-transform"
              >
                {ROOMS.map((room) => (
                  <div
                    key={room.id}
                    className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      room.id === activeRoom.id
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-[1.04] pointer-events-none"
                    }`}
                  >
                    <Image
                      src={room.image}
                      alt={`${room.name} interior at Aryan Hotel`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sculpted Apple-Style Thumbnail Selector Strip */}
        <div className="room-thumb-grid mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {filteredRooms.map((room, idx) => {
            const isActive = room.id === activeRoom.id;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`room-thumb-item group cursor-pointer flex items-center justify-between gap-3 rounded-2xl p-3 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 ${
                  isActive
                    ? "bg-white shadow-soft ring-1 ring-[#111315]/12"
                    : "bg-white/60 hover:bg-white hover:shadow-soft"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-[#E6E8EB]">
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      sizes="44px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#787F8A] tabular-nums">
                      {room.sizeSqm} m&sup2; &middot; {room.floors}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium tracking-[-0.015em] text-[#111315]">
                      {room.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <span
                    className={`text-xs font-medium tabular-nums transition-colors ${
                      isActive ? "text-[#111315]" : "text-[#787F8A]"
                    }`}
                  >
                    ${room.pricePerNight}
                  </span>
                  <ArrowUpRight
                    className={`h-3.5 w-3.5 transition-all duration-200 ${
                      isActive
                        ? "text-[#111315] opacity-100 translate-x-0.5 -translate-y-0.5"
                        : "text-[#787F8A] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
