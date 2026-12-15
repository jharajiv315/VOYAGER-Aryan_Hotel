"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SearchQuery } from "./HeroSection";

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

export function formatShortDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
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
  const [activePopover, setActivePopover] = useState<
    "checkIn" | "checkOut" | "guests" | null
  >(null);
  const [isShown, setIsShown] = useState(false);
  const [closing, setClosing] = useState(false);
  const [viewMonth, setViewMonth] = useState<{ year: number; month: number }>({
    year: 2026,
    month: 11,
  });

  const containerRef = useRef<HTMLDivElement | null>(null);

  const openPopover = (field: "checkIn" | "checkOut" | "guests") => {
    if (field === "checkIn" || field === "checkOut") {
      const targetIso =
        field === "checkIn" ? searchQuery.checkIn : searchQuery.checkOut;
      const [y, m] = targetIso.split("-").map(Number);
      if (y && m) {
        setViewMonth({ year: y, month: m - 1 });
      }
    }
    setClosing(false);
    setActivePopover(field);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsShown(true));
    });
  };

  const closePopover = () => {
    if (!activePopover) return;
    setIsShown(false);
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      setActivePopover(null);
    }, 180);
  };

  useEffect(() => {
    if (!activePopover) return;
    const onDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        closePopover();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePopover();
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePopover]);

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
      if (
        next.getFullYear() < 2026 ||
        (next.getFullYear() === 2026 && next.getMonth() < 11)
      ) {
        return { year: 2026, month: 11 };
      }
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const handleSelectDay = (day: number) => {
    const iso = toIsoDate(viewMonth.year, viewMonth.month, day);
    if (iso < MIN_DATE) return;

    if (activePopover === "checkIn") {
      const nextOut =
        searchQuery.checkOut <= iso ? addDaysIso(iso, 1) : searchQuery.checkOut;
      onChangeSearch({ ...searchQuery, checkIn: iso, checkOut: nextOut });
      setActivePopover("checkOut");
    } else {
      if (iso <= searchQuery.checkIn) {
        onChangeSearch({
          ...searchQuery,
          checkIn: iso,
          checkOut: addDaysIso(iso, 1),
        });
      } else {
        onChangeSearch({ ...searchQuery, checkOut: iso });
        closePopover();
      }
    }
  };

  const handleCheckAvailability = () => {
    closePopover();
    const staysEl = document.getElementById("stays");
    if (staysEl) {
      staysEl.scrollIntoView({ behavior: "smooth" });
    } else {
      onQuickReserve();
    }
  };

  const dropdownOpen = Boolean(activePopover) && isShown && !closing;

  return (
    <div ref={containerRef} className="relative">
      {/* Warm White Architectural Availability Bar */}
      <div className="rounded-[6px] border border-[#E4DFD6] bg-white shadow-[0_10px_30px_rgba(26,25,24,0.05)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12">
          {/* Destination */}
          <div className="lg:col-span-3 px-4 sm:px-5 py-3.5 flex flex-col justify-center border-b sm:border-r border-[#E4DFD6] lg:border-b-0">
            <span className="text-[11px] uppercase tracking-[0.06em] text-[#8F8A82]">
              Destination
            </span>
            <span className="mt-0.5 text-[14px] font-medium text-[#1A1918]">
              Mumbai, Maharashtra
            </span>
          </div>

          {/* Check-in */}
          <button
            type="button"
            onClick={() =>
              activePopover === "checkIn"
                ? closePopover()
                : openPopover("checkIn")
            }
            className={`cursor-pointer lg:col-span-2 px-4 sm:px-5 py-3.5 text-left transition-colors duration-200 border-b lg:border-b-0 lg:border-r border-[#E4DFD6] ${
              activePopover === "checkIn"
                ? "bg-[#F2EFE9]"
                : "hover:bg-[#F9F7F3]"
            }`}
          >
            <span className="block text-[11px] uppercase tracking-[0.06em] text-[#8F8A82]">
              Check-in
            </span>
            <span className="mt-0.5 block text-[14px] font-medium text-[#1A1918] tabular-nums whitespace-nowrap">
              {formatShortDate(searchQuery.checkIn)}
            </span>
          </button>

          {/* Check-out */}
          <button
            type="button"
            onClick={() =>
              activePopover === "checkOut"
                ? closePopover()
                : openPopover("checkOut")
            }
            className={`cursor-pointer lg:col-span-2 px-4 sm:px-5 py-3.5 text-left transition-colors duration-200 border-b sm:border-r lg:border-b-0 border-[#E4DFD6] ${
              activePopover === "checkOut"
                ? "bg-[#F2EFE9]"
                : "hover:bg-[#F9F7F3]"
            }`}
          >
            <span className="block text-[11px] uppercase tracking-[0.06em] text-[#8F8A82]">
              Check-out
            </span>
            <span className="mt-0.5 block text-[14px] font-medium text-[#1A1918] tabular-nums whitespace-nowrap">
              {formatShortDate(searchQuery.checkOut)}
            </span>
          </button>

          {/* Guests */}
          <button
            type="button"
            onClick={() =>
              activePopover === "guests"
                ? closePopover()
                : openPopover("guests")
            }
            className={`cursor-pointer lg:col-span-2 px-4 sm:px-5 py-3.5 text-left transition-colors duration-200 border-b lg:border-b-0 lg:border-r border-[#E4DFD6] ${
              activePopover === "guests"
                ? "bg-[#F2EFE9]"
                : "hover:bg-[#F9F7F3]"
            }`}
          >
            <span className="block text-[11px] uppercase tracking-[0.06em] text-[#8F8A82]">
              Guests
            </span>
            <span className="mt-0.5 block text-[14px] font-medium text-[#1A1918] tabular-nums whitespace-nowrap">
              {searchQuery.guests}{" "}
              {searchQuery.guests === 1 ? "Adult" : "Adults"}
            </span>
          </button>

          {/* Primary Charcoal Availability CTA */}
          <div className="sm:col-span-2 lg:col-span-3 p-2 flex items-center">
            <button
              type="button"
              onClick={handleCheckAvailability}
              className="btn-primary-dark cursor-pointer w-full h-full whitespace-nowrap px-5 py-3.5"
            >
              Check Availability
            </button>
          </div>
        </div>
      </div>

      {/* Warm White Date Picker Popover */}
      {(activePopover === "checkIn" ||
        activePopover === "checkOut" ||
        (closing && activePopover !== "guests")) && (
        <div
          role="dialog"
          aria-label="Select stay dates"
          data-lenis-prevent
          className={`flat-dropdown absolute left-0 right-0 sm:right-auto sm:left-1/4 top-[calc(100%+8px)] z-40 w-full sm:w-[360px] rounded-[6px] border border-[#E4DFD6] bg-white p-5 ${
            dropdownOpen ? "is-open" : ""
          } ${closing ? "is-closing" : ""}`}
        >
          <div className="flex items-center justify-between pb-4 border-b border-[#E4DFD6]">
            <div className="flex items-center gap-4 text-[12px]">
              <button
                type="button"
                onClick={() => setActivePopover("checkIn")}
                className={`cursor-pointer pb-1 border-b transition-colors ${
                  activePopover === "checkIn"
                    ? "border-[#1A1918] text-[#1A1918] font-medium"
                    : "border-transparent text-[#64605A]"
                }`}
              >
                Check-in
              </button>
              <button
                type="button"
                onClick={() => setActivePopover("checkOut")}
                className={`cursor-pointer pb-1 border-b transition-colors ${
                  activePopover === "checkOut"
                    ? "border-[#1A1918] text-[#1A1918] font-medium"
                    : "border-transparent text-[#64605A]"
                }`}
              >
                Check-out
              </button>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => shiftMonth(-1)}
                className="cursor-pointer flex h-7 w-7 items-center justify-center rounded-[4px] border border-[#E4DFD6] text-[#64605A] hover:border-[#1A1918] hover:text-[#1A1918] transition-colors"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => shiftMonth(1)}
                className="cursor-pointer flex h-7 w-7 items-center justify-center rounded-[4px] border border-[#E4DFD6] text-[#64605A] hover:border-[#1A1918] hover:text-[#1A1918] transition-colors"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <p className="mt-4 mb-3 text-center text-[13px] font-medium text-[#1A1918]">
            {monthLabel}
          </p>

          <div className="grid grid-cols-7 text-center text-[11px] text-[#8F8A82] mb-1.5">
            {WEEKDAYS.map((d) => (
              <span key={d} className="py-1">
                {d}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-1 text-center text-[12px] tabular-nums">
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
                  className={`mx-auto flex h-9 w-9 items-center justify-center rounded-[4px] transition-colors ${
                    disabled
                      ? "text-[#8F8A82]/40 cursor-not-allowed"
                      : isStart || isEnd
                      ? "cursor-pointer bg-[#182922] text-[#F9F7F3] font-medium"
                      : inRange
                      ? "cursor-pointer bg-[#F2EFE9] text-[#182922]"
                      : "cursor-pointer text-[#1A1918] hover:bg-[#F2EFE9]"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Warm White Guests Stepper Popover */}
      {activePopover === "guests" && (
        <div
          role="dialog"
          aria-label="Select number of guests"
          className={`flat-dropdown absolute right-0 top-[calc(100%+8px)] z-40 w-[260px] rounded-[6px] border border-[#E4DFD6] bg-white p-5 ${
            dropdownOpen ? "is-open" : ""
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[13px] font-medium text-[#1A1918]">Adults</p>
              <p className="text-[11px] text-[#64605A]">Up to 4 per pavilion</p>
            </div>
            <div className="flex items-center gap-2">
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
                className="cursor-pointer disabled:opacity-40 flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#E4DFD6] text-[#1A1918] hover:border-[#1A1918] transition-colors"
              >
                &minus;
              </button>
              <span className="w-6 text-center text-[13px] font-medium text-[#1A1918] tabular-nums">
                {searchQuery.guests}
              </span>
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
                className="cursor-pointer disabled:opacity-40 flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#E4DFD6] text-[#1A1918] hover:border-[#1A1918] transition-colors"
              >
                +
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
