"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SUITES, SuiteType, formatInr } from "@/data/hotel";
import type { SearchQuery } from "./HeroSection";
import { formatShortDate } from "./BookingDock";

interface RoomDetailModalProps {
  room: SuiteType | null;
  searchQuery: SearchQuery;
  onClose: () => void;
  onReserve: (room: SuiteType) => void;
}

export function RoomDetailModal({
  room,
  searchQuery,
  onClose,
  onReserve,
}: RoomDetailModalProps) {
  const [closing, setClosing] = useState(false);
  const [renderedRoom, setRenderedRoom] = useState<SuiteType | null>(room);
  const [galleryIdx, setGalleryIdx] = useState(0);

  useEffect(() => {
    if (room) {
      const raf = requestAnimationFrame(() => {
        setRenderedRoom(room);
        setGalleryIdx(0);
        setClosing(false);
      });
      return () => cancelAnimationFrame(raf);
    } else if (renderedRoom) {
      const raf = requestAnimationFrame(() => setClosing(true));
      const t = setTimeout(() => {
        setClosing(false);
        setRenderedRoom(null);
      }, 280);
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

  const nights = useMemo(() => {
    const start = new Date(searchQuery.checkIn);
    const end = new Date(searchQuery.checkOut);
    const diff = Math.round(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    );
    return Number.isFinite(diff) && diff > 0 ? diff : 1;
  }, [searchQuery.checkIn, searchQuery.checkOut]);

  if (!renderedRoom && !closing) return null;
  const active = room ?? renderedRoom;
  if (!active) return null;

  const isOpen = Boolean(room) && !closing;
  const roomSubtotal = active.pricePerNightInr * nights;
  const gst = Math.round(roomSubtotal * 0.18);
  const totalInr = roomSubtotal + gst;

  const specs = [
    { label: "Area", value: `${active.sizeSqm} sq.m` },
    { label: "Occupancy", value: active.occupancy },
    { label: "View", value: active.view },
    { label: "Inclusions", value: active.inclusions },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={active.name}
      data-lenis-prevent
      className={`overlay-screen fixed inset-0 z-50 overflow-y-auto bg-[#F9F7F3] text-[#1A1918] ${
        isOpen ? "is-open" : ""
      } ${closing ? "is-closing" : ""}`}
    >
      {/* Persistent Overlay Top Header */}
      <header className="sticky top-0 z-20 h-[72px] border-b border-[#E4DFD6] bg-[#F9F7F3]/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-5 sm:px-10 lg:px-16">
          <span className="font-display-sans text-[15px] sm:text-[16px] font-medium uppercase tracking-[0.18em] text-[#1A1918]">
            ARYAN HOTEL
          </span>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-[13px] font-medium text-[#64605A] transition-colors duration-200 hover:text-[#1A1918]"
          >
            &larr; Back to Suites
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-16 pt-8 pb-28 sm:pb-24">
        {/* Quiet Breadcrumb */}
        <p className="text-[12px] tracking-[0.02em] text-[#8F8A82]">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer hover:text-[#1A1918] transition-colors"
          >
            Stays
          </button>{" "}
          / <span className="text-[#64605A]">{active.name}</span>
        </p>

        {/* Multi-Angle Suite Photograph Switcher */}
        <div className="mt-6">
          <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-[4px] bg-[#ECE7DF]">
            {active.gallery.map((photo, idx) => (
              <div
                key={photo.src + idx}
                className={`absolute inset-0 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  idx === galleryIdx
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between text-[12px] text-[#64605A]">
            <span>{active.gallery[galleryIdx]?.caption ?? active.name}</span>
            {active.gallery.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous suite angle"
                  onClick={() =>
                    setGalleryIdx(
                      (i) =>
                        (i - 1 + active.gallery.length) % active.gallery.length
                    )
                  }
                  className="cursor-pointer flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#E4DFD6] bg-white text-[#1A1918] transition-colors hover:border-[#182922]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span className="px-1.5 tabular-nums text-[#8F8A82]">
                  {galleryIdx + 1} / {active.gallery.length}
                </span>
                <button
                  type="button"
                  aria-label="Next suite angle"
                  onClick={() =>
                    setGalleryIdx((i) => (i + 1) % active.gallery.length)
                  }
                  className="cursor-pointer flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#E4DFD6] bg-white text-[#1A1918] transition-colors hover:border-[#182922]"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Two-Column Content Layout (62% Left / 38% Right) */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Narrative & Hairline Spec Table */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E714F]">
              {active.specLine}
            </p>
            <h1 className="mt-2.5 font-display-sans text-[clamp(2rem,3.6vw,3rem)] font-light leading-[1.1] tracking-[-0.025em] text-[#1A1918]">
              {active.name}
            </h1>

            <p className="mt-6 max-w-[52ch] text-[15px] sm:text-[16px] leading-[1.65] text-[#64605A]">
              {active.narrative}
            </p>

            {/* Hairline-Ruled Specification List */}
            <dl className="mt-10 divide-y divide-[#E4DFD6] border-y border-[#E4DFD6]">
              {specs.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-5"
                >
                  <dt className="sm:col-span-4 text-[12px] uppercase tracking-[0.06em] text-[#8E714F]">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-8 text-[14px] text-[#1A1918]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Sticky Tariff Summary Panel (Pure White + Subtle Border) */}
          <aside className="lg:col-span-5 lg:sticky lg:top-[104px] rounded-[6px] border border-[#E4DFD6] bg-white p-8">
            <div className="flex items-baseline justify-between border-b border-[#E4DFD6] pb-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.06em] text-[#8F8A82]">
                  Nightly Tariff
                </p>
                <p className="mt-1 text-[26px] font-medium tracking-[-0.01em] text-[#1A1918] tabular-nums">
                  {formatInr(active.pricePerNightInr)}
                </p>
              </div>
              <span className="text-[12px] text-[#8F8A82]">excl. GST</span>
            </div>

            <div className="py-5 border-b border-[#E4DFD6] space-y-2 text-[13px] tabular-nums">
              <div className="flex justify-between">
                <span className="text-[#64605A]">Dates</span>
                <span className="font-medium text-[#1A1918]">
                  {formatShortDate(searchQuery.checkIn)} &ndash;{" "}
                  {formatShortDate(searchQuery.checkOut)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64605A]">Guests</span>
                <span className="font-medium text-[#1A1918]">
                  {searchQuery.guests}{" "}
                  {searchQuery.guests === 1 ? "Adult" : "Adults"}
                </span>
              </div>
            </div>

            <div className="py-5 border-b border-[#E4DFD6] space-y-2.5 text-[13px] tabular-nums">
              <div className="flex justify-between">
                <span className="text-[#64605A]">
                  {nights} {nights === 1 ? "Night" : "Nights"}
                </span>
                <span className="text-[#1A1918]">
                  {formatInr(roomSubtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64605A]">Taxes &amp; GST (18%)</span>
                <span className="text-[#1A1918]">{formatInr(gst)}</span>
              </div>
            </div>

            <div className="py-6 flex items-baseline justify-between tabular-nums">
              <span className="text-[14px] font-medium text-[#64605A]">
                Total
              </span>
              <span className="text-[22px] font-medium text-[#1A1918]">
                {formatInr(totalInr)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onReserve(active);
              }}
              className="btn-primary-dark cursor-pointer w-full"
            >
              Reserve Suite
            </button>
          </aside>
        </div>
      </div>

      {/* Clean Mobile Sticky Bottom Reservation Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[#E4DFD6] bg-white px-5 py-3.5 flex items-center justify-between gap-4">
        <div className="tabular-nums">
          <p className="text-[11px] text-[#64605A]">
            Total ({nights} {nights === 1 ? "night" : "nights"})
          </p>
          <p className="text-[16px] font-medium text-[#1A1918]">
            {formatInr(totalInr)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onClose();
            onReserve(active);
          }}
          className="btn-primary-dark cursor-pointer px-6 py-3"
        >
          Reserve Suite
        </button>
      </div>
    </div>
  );
}

interface ReservationModalProps {
  open: boolean;
  initialRoom: SuiteType;
  searchQuery: SearchQuery;
  onChangeSearch: (next: SearchQuery) => void;
  onClose: () => void;
}

type PaymentMethod = "upi" | "card" | "netbanking";

export function ReservationModal({
  open,
  initialRoom,
  searchQuery,
  onChangeSearch,
  onClose,
}: ReservationModalProps) {
  const [closing, setClosing] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState(initialRoom.id);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");

  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [specialRequest, setSpecialRequest] = useState("");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [bankName, setBankName] = useState("HDFC Bank");

  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      const raf = requestAnimationFrame(() => {
        setSelectedRoomId(initialRoom.id);
        setConfirmedCode(null);
        setNameError(false);
        setEmailError(false);
        setClosing(false);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [open, initialRoom]);

  const handleClose = useCallback(() => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onClose();
    }, 280);
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, handleClose]);

  const activeSuite = useMemo(
    () => SUITES.find((r) => r.id === selectedRoomId) ?? SUITES[0],
    [selectedRoomId]
  );

  const nights = useMemo(() => {
    const start = new Date(searchQuery.checkIn);
    const end = new Date(searchQuery.checkOut);
    const diff = Math.round(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    );
    return Number.isFinite(diff) && diff > 0 ? diff : 1;
  }, [searchQuery.checkIn, searchQuery.checkOut]);

  const roomSubtotal = activeSuite.pricePerNightInr * nights;
  const gst = Math.round(roomSubtotal * 0.18);
  const totalInr = roomSubtotal + gst;

  if (!open && !closing) return null;

  const isOpen = open && !closing;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const validName = guestName.trim().length >= 2;
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim());
    setNameError(!validName);
    setEmailError(!validEmail);
    if (!validName || !validEmail) return;

    const code = `ARY-${String(
      Math.floor(100000 + Math.random() * 899999)
    )}`;
    setConfirmedCode(code);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Complete Reservation at Aryan Hotel"
      data-lenis-prevent
      className={`overlay-screen fixed inset-0 z-50 overflow-y-auto bg-[#F9F7F3] text-[#1A1918] ${
        isOpen ? "is-open" : ""
      } ${closing ? "is-closing" : ""}`}
    >
      {/* Distraction-Free Checkout Header */}
      <header className="sticky top-0 z-20 h-[72px] border-b border-[#E4DFD6] bg-[#F9F7F3]/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-5 sm:px-10 lg:px-16">
          <span className="font-display-sans text-[15px] sm:text-[16px] font-medium uppercase tracking-[0.18em] text-[#1A1918]">
            ARYAN HOTEL
          </span>
          <button
            type="button"
            onClick={handleClose}
            className="cursor-pointer text-[13px] font-medium text-[#64605A] transition-colors duration-200 hover:text-[#1A1918]"
          >
            &larr; Return to Suite
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-16 py-12 sm:py-16">
        {confirmedCode ? (
          <div className="mx-auto max-w-2xl rounded-[6px] border border-[#E4DFD6] bg-white p-8 sm:p-12">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#8E714F] tabular-nums">
              Confirmation Reference &middot; {confirmedCode}
            </p>
            <h1 className="mt-3 font-display-sans text-[28px] sm:text-[34px] font-light leading-[1.12] tracking-[-0.02em] text-[#1A1918]">
              We look forward to welcoming you, {guestName}.
            </h1>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#64605A]">
              Your stay in {activeSuite.name} has been confirmed. A complete
              itinerary has been prepared for {guestEmail}.
            </p>

            <dl className="mt-8 divide-y divide-[#E4DFD6] border-y border-[#E4DFD6] text-[13px] tabular-nums">
              <div className="py-4 flex justify-between">
                <dt className="text-[#64605A]">Check-in</dt>
                <dd className="font-medium text-[#1A1918]">
                  {formatShortDate(searchQuery.checkIn)} &middot; 2:00 PM
                </dd>
              </div>
              <div className="py-4 flex justify-between">
                <dt className="text-[#64605A]">Check-out</dt>
                <dd className="font-medium text-[#1A1918]">
                  {formatShortDate(searchQuery.checkOut)} &middot; 12:00 PM
                </dd>
              </div>
              <div className="py-4 flex justify-between">
                <dt className="text-[#64605A]">Total (incl. 18% GST)</dt>
                <dd className="text-[16px] font-medium text-[#1A1918]">
                  {formatInr(totalInr)}
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleClose}
                className="btn-primary-dark cursor-pointer"
              >
                Return to Property
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Checkout Form (58% / 7 cols) */}
            <form
              id="reservation-checkout-form"
              onSubmit={handleConfirm}
              noValidate
              className="lg:col-span-7 space-y-12"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E714F]">
                  Direct Booking &middot; Mumbai
                </p>
                <h1 className="mt-2 font-display-sans text-[clamp(1.85rem,3.4vw,2.75rem)] font-light leading-[1.12] tracking-[-0.025em] text-[#1A1918]">
                  Complete Reservation
                </h1>
              </div>

              {/* Suite & Date Selector */}
              <div className="space-y-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#8E714F]">
                  Suite Selection &amp; Dates
                </p>

                <div className="divide-y divide-[#E4DFD6] border-y border-[#E4DFD6] bg-white">
                  {SUITES.map((suite) => {
                    const selected = suite.id === activeSuite.id;
                    return (
                      <button
                        key={suite.id}
                        type="button"
                        onClick={() => setSelectedRoomId(suite.id)}
                        className={`cursor-pointer w-full flex items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 ${
                          selected
                            ? "bg-[#F2EFE9] text-[#1A1918]"
                            : "bg-white text-[#64605A] hover:bg-[#F9F7F3] hover:text-[#1A1918]"
                        }`}
                      >
                        <div>
                          <p className="font-display-sans text-[17px] font-medium text-[#1A1918]">
                            {suite.name}
                          </p>
                          <p className="mt-0.5 text-[12px] text-[#64605A] tabular-nums">
                            {suite.specLine}
                          </p>
                        </div>
                        <span className="text-[14px] font-medium text-[#1A1918] tabular-nums shrink-0">
                          {formatInr(suite.pricePerNightInr)} / night
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                  <label className="block">
                    <span className="block text-[11px] uppercase tracking-[0.06em] text-[#64605A]">
                      Check-in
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
                      className="input-underline tabular-nums text-[14px]"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-[11px] uppercase tracking-[0.06em] text-[#64605A]">
                      Check-out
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
                      className="input-underline tabular-nums text-[14px]"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-[11px] uppercase tracking-[0.06em] text-[#64605A]">
                      Guests
                    </span>
                    <select
                      value={searchQuery.guests}
                      onChange={(e) =>
                        onChangeSearch({
                          ...searchQuery,
                          guests: Number(e.target.value),
                        })
                      }
                      className="input-underline cursor-pointer bg-[#F9F7F3] text-[14px] tabular-nums"
                    >
                      {[1, 2, 3, 4].map((n) => (
                        <option key={n} value={n} className="bg-white">
                          {n} {n === 1 ? "Adult" : "Adults"}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              {/* GUEST DETAILS (Underline-only inputs) */}
              <div className="space-y-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#8E714F]">
                  Guest Details
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-[11px] tracking-[0.04em] text-[#64605A]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      placeholder="Aarav Mehta"
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        if (nameError) setNameError(false);
                      }}
                      className="input-underline"
                    />
                    {nameError && (
                      <p className="mt-1.5 text-[12px] text-[#B43C32]">
                        Please enter your full name.
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-[11px] tracking-[0.04em] text-[#64605A]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      placeholder="guest@domain.in"
                      value={guestEmail}
                      onChange={(e) => {
                        setGuestEmail(e.target.value);
                        if (emailError) setEmailError(false);
                      }}
                      className="input-underline"
                    />
                    {emailError && (
                      <p className="mt-1.5 text-[12px] text-[#B43C32]">
                        Please enter a valid email address.
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-[11px] tracking-[0.04em] text-[#64605A]"
                    >
                      Phone (+91)
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      placeholder="+91 98200 00000"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="input-underline tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-notes"
                      className="block text-[11px] tracking-[0.04em] text-[#64605A]"
                    >
                      Special Requests
                    </label>
                    <input
                      id="res-notes"
                      type="text"
                      placeholder="Chauffeur arrival time, dietary notes"
                      value={specialRequest}
                      onChange={(e) => setSpecialRequest(e.target.value)}
                      className="input-underline"
                    />
                  </div>
                </div>
              </div>

              {/* PAYMENT METHOD */}
              <div className="space-y-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#8E714F]">
                  Payment Method
                </p>

                <div
                  role="tablist"
                  aria-label="Payment method"
                  className="grid grid-cols-3 rounded-[4px] border border-[#E4DFD6] divide-x divide-[#E4DFD6] bg-white overflow-hidden"
                >
                  {[
                    { id: "upi" as const, label: "UPI" },
                    { id: "card" as const, label: "Credit / Debit Card" },
                    { id: "netbanking" as const, label: "Net Banking" },
                  ].map((tab) => {
                    const active = paymentMethod === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setPaymentMethod(tab.id)}
                        className={`cursor-pointer py-3.5 px-2 text-[12px] sm:text-[13px] transition-colors duration-200 border-t-2 ${
                          active
                            ? "border-t-[#1A1918] bg-[#F2EFE9] text-[#1A1918] font-medium"
                            : "border-t-transparent bg-white text-[#64605A] hover:text-[#1A1918]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {paymentMethod === "upi" && (
                  <div>
                    <label
                      htmlFor="pay-upi"
                      className="block text-[11px] tracking-[0.04em] text-[#64605A]"
                    >
                      UPI ID / VPA
                    </label>
                    <input
                      id="pay-upi"
                      type="text"
                      placeholder="name@okhdfcbank"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="input-underline"
                    />
                  </div>
                )}

                {paymentMethod === "card" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label
                        htmlFor="pay-card"
                        className="block text-[11px] tracking-[0.04em] text-[#64605A]"
                      >
                        Card Number
                      </label>
                      <input
                        id="pay-card"
                        type="text"
                        placeholder="4532 •••• •••• 8841"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="input-underline tabular-nums"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="pay-exp"
                        className="block text-[11px] tracking-[0.04em] text-[#64605A]"
                      >
                        Expiry (MM / YY)
                      </label>
                      <input
                        id="pay-exp"
                        type="text"
                        placeholder="08 / 29"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="input-underline tabular-nums"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === "netbanking" && (
                  <div>
                    <label
                      htmlFor="pay-bank"
                      className="block text-[11px] tracking-[0.04em] text-[#64605A]"
                    >
                      Select Bank
                    </label>
                    <select
                      id="pay-bank"
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="input-underline cursor-pointer bg-[#F9F7F3]"
                    >
                      <option value="HDFC Bank" className="bg-white">
                        HDFC Bank
                      </option>
                      <option value="ICICI Bank" className="bg-white">
                        ICICI Bank
                      </option>
                      <option value="State Bank of India" className="bg-white">
                        State Bank of India
                      </option>
                      <option value="Axis Bank" className="bg-white">
                        Axis Bank
                      </option>
                    </select>
                  </div>
                )}
              </div>

              <div className="lg:hidden">
                <button
                  type="submit"
                  className="btn-primary-dark cursor-pointer w-full"
                >
                  Confirm Reservation &middot; {formatInr(totalInr)}
                </button>
              </div>
            </form>

            {/* Right Sticky Stay Summary (42% / 5 cols) */}
            <aside className="lg:col-span-5 lg:sticky lg:top-[104px] rounded-[6px] border border-[#E4DFD6] bg-white overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECE7DF]">
                <Image
                  src={activeSuite.image}
                  alt={activeSuite.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="p-8">
                <h2 className="font-display-sans text-[22px] font-medium text-[#1A1918]">
                  {activeSuite.name}
                </h2>
                <p className="mt-1.5 text-[12px] text-[#64605A] tabular-nums">
                  {formatShortDate(searchQuery.checkIn)} &ndash;{" "}
                  {formatShortDate(searchQuery.checkOut)} ({nights}{" "}
                  {nights === 1 ? "Night" : "Nights"}) &middot;{" "}
                  {searchQuery.guests}{" "}
                  {searchQuery.guests === 1 ? "Adult" : "Adults"}
                </p>

                <div className="mt-6 pt-5 border-t border-[#E4DFD6] space-y-3 text-[13px] tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-[#64605A]">
                      Suite Tariff ({nights}{" "}
                      {nights === 1 ? "night" : "nights"})
                    </span>
                    <span className="text-[#1A1918]">
                      {formatInr(roomSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64605A]">
                      Taxes &amp; GST (18%)
                    </span>
                    <span className="text-[#1A1918]">{formatInr(gst)}</span>
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-[#E4DFD6] flex items-baseline justify-between tabular-nums">
                  <span className="text-[14px] font-medium text-[#64605A]">
                    Total
                  </span>
                  <span className="text-[22px] font-medium text-[#1A1918]">
                    {formatInr(totalInr)}
                  </span>
                </div>

                <p className="mt-5 text-[12px] leading-[1.6] text-[#8F8A82]">
                  Complimentary cancellation up to 7 days prior to check-in.
                </p>

                <button
                  type="submit"
                  form="reservation-checkout-form"
                  className="hidden lg:block btn-primary-dark cursor-pointer w-full mt-6"
                >
                  Confirm Reservation
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
