"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Eye,
  Maximize2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { ROOMS, type RoomCategory, type RoomType } from "@/data/hotel";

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

  const filteredRooms = useMemo(() => {
    if (category === "all") return ROOMS;
    return ROOMS.filter((room) => room.category === category);
  }, [category]);

  const safeIndex = activeIndex < filteredRooms.length ? activeIndex : 0;
  const activeRoom = filteredRooms[safeIndex] ?? ROOMS[0];

  const handleSelectTab = (nextCat: RoomCategory) => {
    setCategory(nextCat);
    setActiveIndex(0);
  };

  const cycleRoom = (dir: -1 | 1) => {
    setActiveIndex(
      (prev) => (prev + dir + filteredRooms.length) % filteredRooms.length
    );
  };

  return (
    <section id="rooms" className="bg-[#2C211B] py-16 sm:py-28 text-[#FAF8F5]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        {/* Header + Clean Architectural Category Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/12">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C89D7C]">
              64 Rooms &middot; Direct Best-Rate Guarantee
            </p>
            <h2 className="mt-2.5 font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.02em] text-[#FAF8F5]">
              Discover your{" "}
              <span className="italic text-[#E5CEB9]">ideal room</span>.
            </h2>
          </div>

          <div
            className="flex items-center gap-5 overflow-x-auto no-scrollbar"
            role="tablist"
            aria-label="Room categories"
          >
            {TABS.map((t) => {
              const selected = category === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectTab(t.id)}
                  className={`cursor-pointer whitespace-nowrap pb-1.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors border-b ${
                    selected
                      ? "border-[#C89D7C] text-[#C89D7C]"
                      : "border-transparent text-[#B8B2A6] hover:text-[#FAF8F5]"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Unboxed Editorial Split Showcase */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Specs & Direct Booking */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C89D7C]">
                  {activeRoom.floors} &middot; {activeRoom.view}
                </span>
                {filteredRooms.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous room"
                      onClick={() => cycleRoom(-1)}
                      className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#FAF8F5] transition-colors hover:border-[#C89D7C] hover:text-[#C89D7C]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next room"
                      onClick={() => cycleRoom(1)}
                      className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#FAF8F5] transition-colors hover:border-[#C89D7C] hover:text-[#C89D7C]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-editorial text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-[#FAF8F5] tabular-nums">
                  ${activeRoom.pricePerNight}
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#B8B2A6]">
                  / night
                </span>
              </div>

              <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-normal text-[#E5CEB9]">
                {activeRoom.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#D8D2C7]">
                {activeRoom.description}
              </p>

              {/* Hairline Architectural Spec Grid */}
              <div className="mt-7 grid grid-cols-2 gap-y-3.5 gap-x-4 border-y border-white/12 py-5 text-xs text-[#D8D2C7]">
                <div className="flex items-center gap-2.5">
                  <Maximize2
                    className="h-3.5 w-3.5 text-[#C89D7C]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{activeRoom.sizeSqm} m&sup2;</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Eye className="h-3.5 w-3.5 text-[#C89D7C]" aria-hidden="true" />
                  <span>{activeRoom.view}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <BedDouble
                    className="h-3.5 w-3.5 text-[#C89D7C]"
                    aria-hidden="true"
                  />
                  <span>{activeRoom.bed}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-[#C89D7C]"
                    aria-hidden="true"
                  />
                  <span>{activeRoom.smoking}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Users
                    className="h-3.5 w-3.5 text-[#C89D7C]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{activeRoom.occupancy}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Coffee
                    className="h-3.5 w-3.5 text-[#C89D7C]"
                    aria-hidden="true"
                  />
                  <span>{activeRoom.breakfast}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onBookRoom(activeRoom)}
                className="cursor-pointer rounded-full bg-[#C89D7C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#2C211B] transition-colors duration-200 hover:bg-[#D8B394]"
              >
                Book Now
              </button>
              <button
                type="button"
                onClick={() => onViewRoom(activeRoom)}
                className="cursor-pointer inline-flex items-center gap-1.5 border-b border-[#FAF8F5]/35 pb-1 text-xs font-medium uppercase tracking-[0.12em] text-[#FAF8F5] transition-colors duration-200 hover:border-[#C89D7C] hover:text-[#C89D7C]"
              >
                <span>Room Details</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Unboxed Architectural Photograph */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative h-[280px] sm:h-[420px] lg:h-[490px] w-full overflow-hidden bg-[#221914]">
              {filteredRooms.map((room) => (
                <div
                  key={room.id}
                  className={`absolute inset-0 transition-opacity duration-400 ${
                    room.id === activeRoom.id
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={room.image}
                    alt={`${room.name} interior at Aryan Hotel`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Editorial Hairline Room Index */}
        <div className="mt-12 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {filteredRooms.map((room, idx) => {
            const isActive = room.id === activeRoom.id;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group cursor-pointer flex items-center justify-between gap-3 py-4 px-2 sm:px-4 text-left transition-colors duration-200 border-b-2 ${
                  isActive
                    ? "border-[#C89D7C] text-[#FAF8F5]"
                    : "border-transparent text-[#B8B2A6] hover:text-[#FAF8F5]"
                }`}
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#B8B2A6] tabular-nums">
                    0{idx + 1} &middot; {room.sizeSqm} m&sup2;
                  </p>
                  <p className="mt-0.5 truncate text-sm font-medium text-[#FAF8F5]">
                    {room.name}
                  </p>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <span
                    className={`text-xs font-medium tabular-nums ${
                      isActive ? "text-[#C89D7C]" : "text-[#B8B2A6]"
                    }`}
                  >
                    ${room.pricePerNight}
                  </span>
                  <ArrowUpRight
                    className={`h-3.5 w-3.5 transition-opacity duration-200 ${
                      isActive
                        ? "text-[#C89D7C] opacity-100"
                        : "text-[#B8B2A6] opacity-0 group-hover:opacity-100"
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
