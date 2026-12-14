"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  BedDouble,
  Calendar,
  Check,
  Maximize2,
  Users,
  X,
} from "lucide-react";
import { ROOMS, RoomType } from "@/data/hotel";
import { SearchQuery } from "./HeroSection";
import { SubtleNumber } from "./SubtleNumber";
import { GeneratedBlock } from "./GenerateEffects";

interface RoomDetailModalProps {
  room: RoomType | null;
  onClose: () => void;
  onReserve: (room: RoomType) => void;
}

export function RoomDetailModal({
  room,
  onClose,
  onReserve,
}: RoomDetailModalProps) {
  const [closing, setClosing] = useState(false);
  const [renderedRoom, setRenderedRoom] = useState<RoomType | null>(room);

  useEffect(() => {
    if (room) {
      const raf = requestAnimationFrame(() => {
        setRenderedRoom(room);
        setClosing(false);
      });
      return () => cancelAnimationFrame(raf);
    } else if (renderedRoom) {
      const raf = requestAnimationFrame(() => setClosing(true));
      const t = setTimeout(() => {
        setClosing(false);
        setRenderedRoom(null);
      }, 150);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(t);
      };
    }
  }, [room, renderedRoom]);

  useEffect(() => {
    if (!room) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [room, onClose]);

  if (!renderedRoom && !closing) return null;
  const active = room ?? renderedRoom;
  if (!active) return null;

  const isOpen = Boolean(room) && !closing;

  return (
    <div
      className={`t-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#2C211B]/70 p-4 sm:p-6 backdrop-blur-sm ${
        isOpen ? "is-open" : ""
      } ${closing ? "is-closing" : ""}`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={active.name}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className={`t-modal relative flex flex-col w-full max-w-3xl max-h-[90svh] overflow-hidden rounded-2xl border border-[#2C211B]/15 bg-[#FAF8F5] shadow-elevated ${
          isOpen ? "is-open" : ""
        } ${closing ? "is-closing" : ""}`}
      >
        <button
          type="button"
          aria-label="Close room details"
          onClick={onClose}
          className="cursor-pointer absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#2C211B]/75 text-[#FAF8F5] backdrop-blur-sm hover:bg-[#2C211B] transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          <div className="relative h-56 sm:h-80 w-full bg-[#2C211B]">
            <Image
              src={active.image}
              alt={active.name}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#2C211B]/12 pb-5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#8B5E3C]">
                  {active.floors} &middot; {active.view}
                </p>
                <h3 className="mt-1 font-editorial text-2xl sm:text-3xl font-normal tracking-[-0.015em] text-[#1C1816]">
                  {active.name}
                </h3>
              </div>
              <div className="text-right">
                <span className="font-editorial text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-[#1C1816] tabular-nums">
                  ${active.pricePerNight}
                </span>
                <span className="ml-1.5 text-xs text-[#635850]">/ night</span>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#635850]">
              {active.description}
            </p>

            <div className="mt-6 divide-y divide-[#2C211B]/10 border-y border-[#2C211B]/12">
              {active.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-start gap-3 py-3 text-xs text-[#1C1816]"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#8B5E3C] mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-5 text-xs text-[#635850]">
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2 className="h-3.5 w-3.5 text-[#8B5E3C]" />
                  {active.sizeSqm} m&sup2;
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble className="h-3.5 w-3.5 text-[#8B5E3C]" />
                  {active.bed}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[#8B5E3C]" />
                  {active.occupancy}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onReserve(active);
                }}
                className="btn-sweep btn-sweep--dark cursor-pointer rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em]"
              >
                <span>Reserve This Suite</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ReservationModalProps {
  open: boolean;
  initialRoom: RoomType;
  searchQuery: SearchQuery;
  onChangeSearch: (next: SearchQuery) => void;
  onClose: () => void;
}

export function ReservationModal({
  open,
  initialRoom,
  searchQuery,
  onChangeSearch,
  onClose,
}: ReservationModalProps) {
  const [closing, setClosing] = useState(false);
  const [visible, setVisible] = useState(open);

  const [selectedRoomId, setSelectedRoomId] = useState(initialRoom.id);
  const [addTransfer, setAddTransfer] = useState(false);
  const [addLateCheckout, setAddLateCheckout] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [specialRequest, setSpecialRequest] = useState("");

  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  const nameWrapRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLDivElement | null>(null);
  const emailWrapRef = useRef<HTMLDivElement | null>(null);
  const emailInputRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      const raf = requestAnimationFrame(() => {
        setSelectedRoomId(initialRoom.id);
        setConfirmedCode(null);
        setVisible(true);
        setClosing(false);
      });
      return () => cancelAnimationFrame(raf);
    } else if (visible) {
      const raf = requestAnimationFrame(() => setClosing(true));
      const t = setTimeout(() => {
        setClosing(false);
        setVisible(false);
      }, 150);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(t);
      };
    }
  }, [open, initialRoom.id, visible]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!visible && !closing) return null;

  const activeRoom =
    ROOMS.find((r) => r.id === selectedRoomId) ?? initialRoom;

  const nights = (() => {
    const start = new Date(searchQuery.checkIn);
    const end = new Date(searchQuery.checkOut);
    const diff = Math.round(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    );
    return Number.isFinite(diff) && diff > 0 ? diff : 1;
  })();

  const roomSubtotal = activeRoom.pricePerNight * nights;
  const extras = (addTransfer ? 85 : 0) + (addLateCheckout ? 60 : 0);
  const taxes = Math.round((roomSubtotal + extras) * 0.12);
  const total = roomSubtotal + extras + taxes;

  const triggerFieldError = (
    wrapEl: HTMLDivElement | null,
    inputEl: HTMLDivElement | null
  ) => {
    if (!wrapEl || !inputEl) return;
    wrapEl.classList.add("is-error");
    inputEl.classList.add("is-error");
    inputEl.classList.remove("is-shaking");
    void inputEl.offsetWidth;
    inputEl.classList.add("is-shaking");
    setTimeout(() => inputEl.classList.remove("is-shaking"), 300);
  };

  const clearFieldError = (
    wrapEl: HTMLDivElement | null,
    inputEl: HTMLDivElement | null
  ) => {
    wrapEl?.classList.remove("is-error");
    inputEl?.classList.remove("is-error");
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;

    if (guestName.trim().length < 2) {
      triggerFieldError(nameWrapRef.current, nameInputRef.current);
      hasError = true;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      triggerFieldError(emailWrapRef.current, emailInputRef.current);
      hasError = true;
    }

    if (hasError) return;

    const code = `ARY-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedCode(code);
  };

  const isOpen = open && !closing;

  return (
    <div
      className={`t-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#2C211B]/70 p-4 sm:p-6 backdrop-blur-sm ${
        isOpen ? "is-open" : ""
      } ${closing ? "is-closing" : ""}`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Direct Reservation at Aryan Hotel"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className={`t-modal relative flex flex-col w-full max-w-2xl max-h-[90svh] overflow-hidden rounded-2xl border border-[#1C1816]/15 bg-[#FAF8F5] shadow-elevated ${
          isOpen ? "is-open" : ""
        } ${closing ? "is-closing" : ""}`}
      >
        <div className="shrink-0 flex items-center justify-between bg-[#2C211B] px-6 sm:px-8 py-5 text-[#FAF8F5]">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#C89D7C]">
              Direct Reservation &middot; Best Rate Guarantee
            </p>
            <h3 className="mt-1 font-editorial text-2xl sm:text-3xl font-normal tracking-[-0.015em] text-[#FAF8F5]">
              {confirmedCode ? "Reservation Confirmed" : "Complete Your Stay"}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close reservation dialog"
            onClick={onClose}
            className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#FAF8F5] hover:border-[#C89D7C] hover:text-[#C89D7C] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          {confirmedCode ? (
            <div className="p-8 sm:p-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#2C211B] text-[#C89D7C]">
                <span
                  className="t-success-check"
                  data-state="in"
                  aria-hidden="true"
                >
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 16.5L13 22.5L25 10.5" />
                  </svg>
                </span>
              </div>

              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B5E3C]">
                Reference {confirmedCode}
              </p>
              <h4 className="mt-2 font-editorial text-2xl sm:text-3xl font-normal tracking-[-0.015em] text-[#1C1816]">
                We look forward to welcoming you, {guestName}.
              </h4>
              <p className="mt-2 text-sm text-[#635850] max-w-md mx-auto">
                A confirmation summary for{" "}
                <span className="font-medium text-[#1C1816]">
                  {activeRoom.name}
                </span>{" "}
                ({nights} {nights === 1 ? "night" : "nights"}) has been prepared
                for <span className="font-medium">{guestEmail}</span>.
              </p>

              <GeneratedBlock
                trigger="mount"
                options={{
                  variant: "generation",
                  duration: 1450,
                  fadeAt: 800,
                  fadeIn: 420,
                }}
                className="mt-7 border-y border-[#1C1816]/14 bg-[#F2ECE4]/60 p-5 text-left text-xs space-y-2.5"
              >
                <div className="flex justify-between">
                  <span className="text-[#635850]">Check-In</span>
                  <span className="font-medium text-[#1C1816] tabular-nums">
                    {searchQuery.checkIn} · from 3:00 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#635850]">Check-Out</span>
                  <span className="font-medium text-[#1C1816] tabular-nums">
                    {searchQuery.checkOut} ·{" "}
                    {addLateCheckout ? "2:00 PM (Late)" : "12:00 PM"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#635850]">Guests</span>
                  <span className="font-medium text-[#1C1816] tabular-nums">
                    {searchQuery.guests}{" "}
                    {searchQuery.guests === 1 ? "Adult" : "Adults"}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#1C1816]/12 pt-2.5 font-medium text-sm">
                  <span className="text-[#1C1816]">Estimated Total</span>
                  <span className="font-semibold text-[#2C211B] tabular-nums">
                    ${total.toLocaleString("en-US")}
                  </span>
                </div>
              </GeneratedBlock>

              <button
                type="button"
                onClick={onClose}
                className="btn-sweep btn-sweep--dark cursor-pointer mt-7 rounded-full px-8 py-3 text-xs font-medium uppercase tracking-[0.12em]"
              >
                <span>Done</span>
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleConfirm}
              noValidate
              className="p-6 sm:p-8 space-y-7"
            >
              {/* 1. Architectural Hairline Accommodation Selector */}
              <div>
                <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#8B5E3C] mb-3">
                  01 &middot; Select Accommodation
                </span>
                <div className="divide-y divide-[#1C1816]/10 border-y border-[#1C1816]/12">
                  {ROOMS.map((room) => {
                    const selected = room.id === activeRoom.id;
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => setSelectedRoomId(room.id)}
                        className={`cursor-pointer w-full flex items-center justify-between gap-4 px-3 py-3 text-left transition-colors ${
                          selected
                            ? "bg-[#F2ECE4]"
                            : "bg-transparent hover:bg-[#F2ECE4]/45"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            aria-hidden="true"
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              selected
                                ? "border-[#2C211B] bg-[#2C211B]"
                                : "border-[#1C1816]/30"
                            }`}
                          >
                            {selected && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[#C89D7C]" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#1C1816] truncate">
                              {room.name}
                            </p>
                            <p className="text-[11px] text-[#635850] truncate">
                              {room.sizeSqm} m&sup2; &middot; {room.bed}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-xs font-medium tabular-nums shrink-0 ${
                            selected ? "text-[#2C211B]" : "text-[#635850]"
                          }`}
                        >
                          ${room.pricePerNight}{" "}
                          <span className="text-[10px] font-normal">/ night</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clean Hairline Dates & Guests Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#1C1816]/12 border-y border-[#1C1816]/12">
                <label className="block px-3 py-3">
                  <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#635850]">
                    <Calendar className="h-3 w-3 text-[#8B5E3C]" /> Check-In
                  </span>
                  <input
                    type="date"
                    value={searchQuery.checkIn}
                    min="2026-12-14"
                    onChange={(e) =>
                      onChangeSearch({
                        ...searchQuery,
                        checkIn: e.target.value,
                      })
                    }
                    className="mt-1.5 w-full bg-transparent text-xs font-medium text-[#1C1816] focus:outline-none"
                  />
                </label>

                <label className="block px-3 py-3">
                  <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#635850]">
                    <Calendar className="h-3 w-3 text-[#8B5E3C]" /> Check-Out
                  </span>
                  <input
                    type="date"
                    value={searchQuery.checkOut}
                    min={searchQuery.checkIn}
                    onChange={(e) =>
                      onChangeSearch({
                        ...searchQuery,
                        checkOut: e.target.value,
                      })
                    }
                    className="mt-1.5 w-full bg-transparent text-xs font-medium text-[#1C1816] focus:outline-none"
                  />
                </label>

                <label className="block px-3 py-3">
                  <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#635850]">
                    <Users className="h-3 w-3 text-[#8B5E3C]" /> Guests
                  </span>
                  <select
                    value={searchQuery.guests}
                    onChange={(e) =>
                      onChangeSearch({
                        ...searchQuery,
                        guests: Number(e.target.value),
                      })
                    }
                    className="mt-1.5 w-full bg-transparent text-xs font-medium text-[#1C1816] focus:outline-none cursor-pointer"
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Adult" : "Adults"}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* 2. Optional Arrival Additions */}
              <div>
                <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#8B5E3C] mb-3">
                  02 &middot; Optional Arrival Additions
                </span>
                <div className="divide-y divide-[#1C1816]/10 border-y border-[#1C1816]/12">
                  <label className="cursor-pointer flex items-center justify-between px-3 py-3 text-xs transition-colors hover:bg-[#F2ECE4]/45">
                    <span className="flex items-center gap-3 text-[#1C1816]">
                      <input
                        type="checkbox"
                        checked={addTransfer}
                        onChange={(e) => setAddTransfer(e.target.checked)}
                        className="accent-[#2C211B] h-4 w-4 cursor-pointer"
                      />
                      <span>Private Chauffeur Pickup</span>
                    </span>
                    <span className="font-medium text-[#635850] tabular-nums">
                      +$85
                    </span>
                  </label>

                  <label className="cursor-pointer flex items-center justify-between px-3 py-3 text-xs transition-colors hover:bg-[#F2ECE4]/45">
                    <span className="flex items-center gap-3 text-[#1C1816]">
                      <input
                        type="checkbox"
                        checked={addLateCheckout}
                        onChange={(e) => setAddLateCheckout(e.target.checked)}
                        className="accent-[#2C211B] h-4 w-4 cursor-pointer"
                      />
                      <span>Late 2:00 PM Check-Out</span>
                    </span>
                    <span className="font-medium text-[#635850] tabular-nums">
                      +$60
                    </span>
                  </label>
                </div>
              </div>

              {/* 3. Guest Details */}
              <div className="space-y-5">
                <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#8B5E3C]">
                  03 &middot; Guest Details
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div ref={nameWrapRef} className="t-input-wrap">
                    <label
                      htmlFor="res-name"
                      className="block text-[10px] font-medium uppercase tracking-[0.14em] text-[#635850] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <div
                      ref={nameInputRef}
                      className="t-input border-b border-[#1C1816]/25 bg-transparent py-2 focus-within:border-[#2C211B]"
                    >
                      <input
                        id="res-name"
                        type="text"
                        placeholder="Aarav Mehta"
                        value={guestName}
                        onChange={(e) => {
                          setGuestName(e.target.value);
                          clearFieldError(
                            nameWrapRef.current,
                            nameInputRef.current
                          );
                        }}
                        className="w-full bg-transparent text-sm text-[#1C1816] placeholder:text-[#827A70] focus:outline-none"
                      />
                    </div>
                    <p className="t-error-msg mt-1 text-[11px] text-[#B43C32]">
                      Please enter your full name.
                    </p>
                  </div>

                  <div ref={emailWrapRef} className="t-input-wrap">
                    <label
                      htmlFor="res-email"
                      className="block text-[10px] font-medium uppercase tracking-[0.14em] text-[#635850] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <div
                      ref={emailInputRef}
                      className="t-input border-b border-[#1C1816]/25 bg-transparent py-2 focus-within:border-[#2C211B]"
                    >
                      <input
                        id="res-email"
                        type="email"
                        placeholder="guest@domain.com"
                        value={guestEmail}
                        onChange={(e) => {
                          setGuestEmail(e.target.value);
                          clearFieldError(
                            emailWrapRef.current,
                            emailInputRef.current
                          );
                        }}
                        className="w-full bg-transparent text-sm text-[#1C1816] placeholder:text-[#827A70] focus:outline-none"
                      />
                    </div>
                    <p className="t-error-msg mt-1 text-[11px] text-[#B43C32]">
                      Please enter a valid email address.
                    </p>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-notes"
                    className="block text-[10px] font-medium uppercase tracking-[0.14em] text-[#635850] mb-1.5"
                  >
                    Arrival Notes (Optional)
                  </label>
                  <input
                    id="res-notes"
                    type="text"
                    placeholder="High floor, feather-free pillows, arrival time..."
                    value={specialRequest}
                    onChange={(e) => setSpecialRequest(e.target.value)}
                    className="w-full border-b border-[#1C1816]/25 bg-transparent py-2 text-sm text-[#1C1816] placeholder:text-[#827A70] focus:border-[#2C211B] focus:outline-none"
                  />
                </div>
              </div>

              {/* Stay Summary */}
              <div className="border-t border-[#1C1816]/12 bg-[#F2ECE4]/65 p-5 space-y-2 text-xs">
                <div className="flex justify-between text-[#635850]">
                  <span>
                    {activeRoom.name} ({nights}{" "}
                    {nights === 1 ? "night" : "nights"})
                  </span>
                  <span className="font-medium tabular-nums text-[#1C1816]">
                    ${roomSubtotal.toLocaleString("en-US")}
                  </span>
                </div>
                {extras > 0 && (
                  <div className="flex justify-between text-[#635850]">
                    <span>Arrival Additions</span>
                    <span className="font-medium tabular-nums text-[#1C1816]">
                      ${extras.toLocaleString("en-US")}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#635850]">
                  <span>Local Occupancy Taxes (12%)</span>
                  <span className="font-medium tabular-nums text-[#1C1816]">
                    ${taxes.toLocaleString("en-US")}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-[#1C1816]/12 pt-3">
                  <span className="text-sm font-medium text-[#1C1816]">
                    Estimated Stay Total
                  </span>
                  <SubtleNumber
                    value={total}
                    className="font-editorial text-2xl sm:text-3xl font-normal tracking-[-0.015em] text-[#2C211B]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-sweep btn-sweep--dark cursor-pointer w-full rounded-full py-4 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                <span>
                  Confirm Reservation &middot; ${total.toLocaleString("en-US")}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
