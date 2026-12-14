"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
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

  const tabBarRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLSpanElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const filteredRooms = useMemo(() => {
    if (category === "all") return ROOMS;
    return ROOMS.filter((r) => r.category === category);
  }, [category]);

  const safeIndex = activeIndex >= filteredRooms.length ? 0 : activeIndex;
  const activeRoom = filteredRooms[safeIndex] ?? ROOMS[0];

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
    <section id="rooms" className="bg-[#F5F5F7] py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Header + Sliding Pill Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <GeneratedBlock
              trigger="visible"
              options={{ variant: "small-text", duration: 1200 }}
            >
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#8A9099]">
                Accommodations
              </p>
            </GeneratedBlock>

            <GeneratedBlock
              trigger="visible"
              options={{
                variant: "text",
                duration: 2000,
                fadeDelay: 80,
                fade: 90,
                fadeStagger: 35,
                fadeBy: "word",
                particles: true,
              }}
            >
              <h2 className="traced-heading mt-2 text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#111315]">
                Discover your{" "}
                <span className="font-editorial italic font-normal text-[1.12em] tracking-[-0.015em]">
                  ideal room
                </span>
                .
              </h2>
            </GeneratedBlock>
          </div>

          <div
            ref={tabBarRef}
            className="t-tabs self-start md:self-auto"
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
                className="t-tab text-xs font-medium"
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Asymmetric Rounded Showcase Card */}
        <div className="mt-10 rounded-[24px] bg-white p-4 sm:p-6 shadow-soft transition-shadow duration-300 hover:shadow-elevated">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Specs & Direct Booking */}
            <div className="lg:col-span-5 flex flex-col justify-between p-2 sm:p-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex rounded-full bg-[#F5F5F7] px-3 py-1 text-[11px] font-mono text-[#5E646E]">
                    {activeRoom.floors}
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

                <div className="mt-6 flex items-baseline gap-2">
                  <SubtleNumber
                    value={activeRoom.pricePerNight}
                    className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#111315]"
                  />
                  <span className="text-xs text-[#5E646E]">/ night</span>
                </div>

                <h3 className="mt-2 text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#111315]">
                  {activeRoom.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5E646E]">
                  {activeRoom.description}
                </p>

                {/* Crisp Architectural Spec Grid */}
                <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-3.5 border-y border-[#E6E8EB] py-5 text-xs text-[#111315]">
                  <div className="flex items-center gap-2">
                    <Maximize2
                      className="h-3.5 w-3.5 shrink-0 text-[#5E646E]"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      {activeRoom.sizeSqm} m&sup2;
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye
                      className="h-3.5 w-3.5 shrink-0 text-[#5E646E]"
                      aria-hidden="true"
                    />
                    <span>{activeRoom.view}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BedDouble
                      className="h-3.5 w-3.5 shrink-0 text-[#5E646E]"
                      aria-hidden="true"
                    />
                    <span>{activeRoom.bed}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CigaretteOff
                      className="h-3.5 w-3.5 shrink-0 text-[#5E646E]"
                      aria-hidden="true"
                    />
                    <span>{activeRoom.smoking}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users
                      className="h-3.5 w-3.5 shrink-0 text-[#5E646E]"
                      aria-hidden="true"
                    />
                    <span>{activeRoom.occupancy}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Coffee
                      className="h-3.5 w-3.5 shrink-0 text-[#5E646E]"
                      aria-hidden="true"
                    />
                    <span>Breakfast {activeRoom.breakfast}</span>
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

            {/* Right Rounded High-Resolution Photograph with Subtle Hover Scale */}
            <div className="group lg:col-span-7 relative min-h-[290px] sm:min-h-[420px] lg:min-h-[470px] overflow-hidden rounded-[18px] bg-[#0E1012]">
              {ROOMS.map((room) => (
                <div
                  key={room.id}
                  className={`absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    room.id === activeRoom.id
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-[1.03] pointer-events-none"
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

        {/* Clean Interactive Selector Strip with Tactile Hover Lift */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {filteredRooms.map((room, idx) => {
            const isActive = room.id === activeRoom.id;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group cursor-pointer flex items-center justify-between rounded-2xl border p-4 text-left transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 ${
                  isActive
                    ? "border-[#111315] bg-white shadow-soft"
                    : "border-transparent bg-white/70 hover:bg-white hover:border-[#D0D4DA] hover:shadow-soft"
                }`}
              >
                <div>
                  <p className="text-[11px] font-mono text-[#8A9099]">
                    0{idx + 1} &middot; {room.sizeSqm} m&sup2;
                  </p>
                  <p className="mt-1 text-base font-medium tracking-[-0.015em] text-[#111315]">
                    {room.name}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-mono text-[#5E646E] tabular-nums">
                    ${room.pricePerNight}
                  </span>
                  <ArrowUpRight
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isActive
                        ? "text-[#111315] translate-x-0.5 -translate-y-0.5"
                        : "text-[#8A9099] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
