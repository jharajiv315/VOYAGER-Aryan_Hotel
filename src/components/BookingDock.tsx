"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, Users } from "lucide-react";
import { SearchQuery } from "./HeroSection";
import { GeneratedBlock } from "./GenerateEffects";

interface BookingDockProps {
  searchQuery: SearchQuery;
  onChangeSearch: (next: SearchQuery) => void;
  onQuickReserve: () => void;
}

const MIN_DATE = "2026-12-14";
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function toIsoDate(year: number, monthZeroIndexed: number, day: number): string {
  const m = String(monthZeroIndexed + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function formatReadableDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function addDaysIso(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return toIsoDate(dt.getFullYear(), dt.getMonth(), dt.getDate());
}

export function BookingDock({
  searchQuery,
  onChangeSearch,
  onQuickReserve,
}: BookingDockProps) {
  const [activeField, setActiveField] = useState<"checkIn" | "checkOut" | null>(
    null
  );
  const [isShown, setIsShown] = useState(false);
  const [closing, setClosing] = useState(false);
  const [viewMonth, setViewMonth] = useState<{ year: number; month: number }>({
    year: 2026,
    month: 11, // December 2026
  });

  const containerRef = useRef<HTMLDivElement | null>(null);

  const openPicker = (field: "checkIn" | "checkOut") => {
    const targetIso =
      field === "checkIn" ? searchQuery.checkIn : searchQuery.checkOut;
    const [y, m] = targetIso.split("-").map(Number);
    if (y && m) {
      setViewMonth({ year: y, month: m - 1 });
    }
    setClosing(false);
    setActiveField(field);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsShown(true));
    });
  };

  const closePicker = () => {
    if (!activeField) return;
    setIsShown(false);
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      setActiveField(null);
    }, 150);
  };

  useEffect(() => {
    if (!activeField) return;
    const onDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        closePicker();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePicker();
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeField]);

  const nightCount = useMemo(() => {
    const start = new Date(searchQuery.checkIn);
    const end = new Date(searchQuery.checkOut);
    const diff = Math.round(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    );
    return Number.isFinite(diff) && diff > 0 ? diff : 1;
  }, [searchQuery.checkIn, searchQuery.checkOut]);

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewMonth.year, viewMonth.month, 1).getDay();
    const totalDays = new Date(
      viewMonth.year,
      viewMonth.month + 1,
      0
    ).getDate();
    const cells: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) cells.push(d);
    return cells;
  }, [viewMonth]);

  const monthLabel = new Date(
    viewMonth.year,
    viewMonth.month,
    1
  ).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const shiftMonth = (delta: -1 | 1) => {
    setViewMonth((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      // Prevent scrolling before Dec 2026
      if (next.getFullYear() < 2026 || (next.getFullYear() === 2026 && next.getMonth() < 11)) {
        return { year: 2026, month: 11 };
      }
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const handleSelectDay = (day: number) => {
    const iso = toIsoDate(viewMonth.year, viewMonth.month, day);
    if (iso < MIN_DATE) return;

    if (activeField === "checkIn") {
      const nextOut =
        searchQuery.checkOut <= iso ? addDaysIso(iso, 1) : searchQuery.checkOut;
      onChangeSearch({ ...searchQuery, checkIn: iso, checkOut: nextOut });
      setActiveField("checkOut");
    } else {
      if (iso <= searchQuery.checkIn) {
        onChangeSearch({
          ...searchQuery,
          checkIn: iso,
          checkOut: addDaysIso(iso, 1),
        });
      } else {
        onChangeSearch({ ...searchQuery, checkOut: iso });
        closePicker();
      }
    }
  };

  const dropdownOpen = Boolean(activeField) && isShown && !closing;

  return (
    <div ref={containerRef} className="relative mt-10 sm:mt-12">
      <GeneratedBlock
        trigger="visible"
        options={{
          variant: "generation",
          duration: 1500,
          fadeAt: 800,
          fadeIn: 450,
        }}
        className="mx-auto max-w-[980px] rounded-[24px] lg:rounded-full border border-[#E6E8EB] bg-white p-2 sm:p-2.5 shadow-soft transition-shadow duration-300 hover:shadow-elevated"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row lg:items-center gap-1 sm:gap-2 lg:gap-0">
          {/* Check-In Trigger */}
          <button
            type="button"
            onClick={() =>
              activeField === "checkIn" ? closePicker() : openPicker("checkIn")
            }
            className={`cursor-pointer lg:flex-1 flex flex-col justify-center rounded-2xl lg:rounded-full px-4 sm:px-5 py-3 text-left transition-colors duration-200 ${
              activeField === "checkIn"
                ? "bg-[#F5F5F7]"
                : "hover:bg-[#F5F5F7]/75"
            }`}
          >
            <span className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#787F8A] whitespace-nowrap">
              <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Check-In</span>
            </span>
            <span className="mt-1 text-sm font-medium tracking-[-0.01em] text-[#111315] whitespace-nowrap tabular-nums">
              {formatReadableDate(searchQuery.checkIn)}
            </span>
          </button>

          {/* Subtle Hairline + Night Count Pill */}
          <div className="hidden lg:flex items-center justify-center px-1">
            <span className="rounded-full bg-[#F5F5F7] px-2.5 py-1 text-[11px] font-medium text-[#5E646E] whitespace-nowrap tabular-nums">
              {nightCount} {nightCount === 1 ? "night" : "nights"}
            </span>
          </div>
          <div className="h-px w-full bg-[#E6E8EB] sm:hidden" />

          {/* Check-Out Trigger */}
          <button
            type="button"
            onClick={() =>
              activeField === "checkOut"
                ? closePicker()
                : openPicker("checkOut")
            }
            className={`cursor-pointer lg:flex-1 flex flex-col justify-center rounded-2xl lg:rounded-full px-4 sm:px-5 py-3 text-left transition-colors duration-200 ${
              activeField === "checkOut"
                ? "bg-[#F5F5F7]"
                : "hover:bg-[#F5F5F7]/75"
            }`}
          >
            <span className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#787F8A] whitespace-nowrap">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Check-Out</span>
              </span>
              <span className="lg:hidden text-[#111315]">
                {nightCount} {nightCount === 1 ? "night" : "nights"}
              </span>
            </span>
            <span className="mt-1 text-sm font-medium tracking-[-0.01em] text-[#111315] whitespace-nowrap tabular-nums">
              {formatReadableDate(searchQuery.checkOut)}
            </span>
          </button>

          <div className="hidden lg:block h-8 w-px bg-[#E6E8EB] mx-1" />
          <div className="h-px w-full bg-[#E6E8EB] sm:hidden" />

          {/* Guests Stepper */}
          <div className="lg:flex-1 flex items-center justify-between gap-4 rounded-2xl lg:rounded-full px-4 sm:px-5 py-3 hover:bg-[#F5F5F7]/50 transition-colors">
            <div>
              <span className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#787F8A] whitespace-nowrap">
                <Users className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Guests</span>
              </span>
              <p className="mt-1 text-sm font-medium tracking-[-0.01em] text-[#111315] whitespace-nowrap tabular-nums">
                {searchQuery.guests}{" "}
                {searchQuery.guests === 1 ? "Adult" : "Adults"}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label="Decrease guests"
                disabled={searchQuery.guests <= 1}
                onClick={() =>
                  onChangeSearch({
                    ...searchQuery,
                    guests: Math.max(1, searchQuery.guests - 1),
                  })
                }
                className="btn-sweep btn-sweep--light cursor-pointer disabled:opacity-40 disabled:pointer-events-none flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-full text-sm font-medium"
              >
                <span>-</span>
              </button>
              <button
                type="button"
                aria-label="Increase guests"
                disabled={searchQuery.guests >= 4}
                onClick={() =>
                  onChangeSearch({
                    ...searchQuery,
                    guests: Math.min(4, searchQuery.guests + 1),
                  })
                }
                className="btn-sweep btn-sweep--light cursor-pointer disabled:opacity-40 disabled:pointer-events-none flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-full text-sm font-medium"
              >
                <span>+</span>
              </button>
            </div>
          </div>

          {/* Primary Single-Line Pill CTA */}
          <div className="pt-1 sm:pt-0 lg:pl-2 flex items-center">
            <button
              type="button"
              onClick={() => {
                closePicker();
                onQuickReserve();
              }}
              className="btn-sweep btn-sweep--dark cursor-pointer w-full rounded-2xl lg:rounded-full px-7 py-4 text-xs font-medium whitespace-nowrap"
            >
              <span>Check Availability</span>
            </button>
          </div>
        </div>
      </GeneratedBlock>

      {/* Apple-Style Anchored Calendar Popover (Transitions.dev 05-menu-dropdown) */}
      {(activeField || closing) && (
        <div
          data-origin="top-center"
          role="dialog"
          aria-label="Select stay dates"
          className={`t-dropdown absolute left-1/2 -translate-x-1/2 top-[calc(100%+12px)] z-40 w-[min(calc(100vw-2rem),372px)] rounded-3xl border border-[#E6E8EB] bg-white p-4 sm:p-5 shadow-elevated ${
            dropdownOpen ? "is-open" : ""
          } ${closing ? "is-closing" : ""}`}
        >
          {/* Mode Tabs Indicator */}
          <div className="flex items-center justify-between pb-4 border-b border-[#E6E8EB]">
            <div className="flex items-center gap-1.5 rounded-full bg-[#F5F5F7] p-1 text-[11px] font-medium">
              <button
                type="button"
                onClick={() => setActiveField("checkIn")}
                className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${
                  activeField === "checkIn"
                    ? "bg-white text-[#111315] shadow-sm"
                    : "text-[#5E646E]"
                }`}
              >
                Check-In
              </button>
              <button
                type="button"
                onClick={() => setActiveField("checkOut")}
                className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${
                  activeField === "checkOut"
                    ? "bg-white text-[#111315] shadow-sm"
                    : "text-[#5E646E]"
                }`}
              >
                Check-Out
              </button>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => shiftMonth(-1)}
                className="cursor-pointer flex h-7 w-7 items-center justify-center rounded-full border border-[#E6E8EB] text-[#111315] hover:bg-[#F5F5F7] transition-colors"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => shiftMonth(1)}
                className="cursor-pointer flex h-7 w-7 items-center justify-center rounded-full border border-[#E6E8EB] text-[#111315] hover:bg-[#F5F5F7] transition-colors"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <p className="mt-4 text-center text-sm font-medium tracking-[-0.015em] text-[#111315]">
            {monthLabel}
          </p>

          <div className="mt-3 grid grid-cols-7 text-center text-[11px] font-medium uppercase tracking-[0.06em] text-[#787F8A]">
            {WEEKDAYS.map((w) => (
              <span key={w} className="py-1.5">
                {w}
              </span>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-y-1 text-center">
            {calendarCells.map((day, idx) => {
              if (!day) return <span key={`empty-${idx}`} />;
              const iso = toIsoDate(viewMonth.year, viewMonth.month, day);
              const disabled = iso < MIN_DATE;
              const isStart = iso === searchQuery.checkIn;
              const isEnd = iso === searchQuery.checkOut;
              const inRange =
                iso > searchQuery.checkIn && iso < searchQuery.checkOut;

              return (
                <button
                  key={iso}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleSelectDay(day)}
                  className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full text-xs tabular-nums transition-colors ${
                    disabled
                      ? "text-[#D0D4DA] cursor-not-allowed"
                      : isStart || isEnd
                      ? "cursor-pointer bg-[#111315] text-white font-medium"
                      : inRange
                      ? "cursor-pointer bg-[#F5F5F7] text-[#111315]"
                      : "cursor-pointer text-[#111315] hover:bg-[#F5F5F7]"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[#E6E8EB] pt-3.5 text-xs">
            <span className="text-xs font-medium text-[#5E646E] tabular-nums">
              {nightCount} {nightCount === 1 ? "night" : "nights"} selected
            </span>
            <button
              type="button"
              onClick={closePicker}
              className="btn-sweep btn-sweep--dark cursor-pointer rounded-full px-4 py-1.5 text-[11px] font-medium"
            >
              <span>Done</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
