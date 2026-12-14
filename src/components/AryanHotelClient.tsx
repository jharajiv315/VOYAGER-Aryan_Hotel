"use client";

import React, { useCallback, useRef, useState } from "react";
import { ROOMS, RoomType } from "@/data/hotel";
import { Navbar } from "./Navbar";
import { HeroSection, SearchQuery } from "./HeroSection";
import { SpacesShowcase } from "./SpacesShowcase";
import { RoomsCollection } from "./RoomsCollection";
import { AmenitiesAndSanctuary } from "./AmenitiesAndSanctuary";
import { FaqSection } from "./FaqSection";
import { Footer } from "./Footer";
import { ReservationModal, RoomDetailModal } from "./BookingModals";
import { Toast } from "./Toast";

export function AryanHotelClient() {
  const [introDone, setIntroDone] = useState(false);

  const [searchQuery, setSearchQuery] = useState<SearchQuery>({
    checkIn: "2026-12-18",
    checkOut: "2026-12-21",
    guests: 2,
  });

  const [detailRoom, setDetailRoom] = useState<RoomType | null>(null);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserveRoom, setReserveRoom] = useState<RoomType>(ROOMS[0]);

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMsg(null);
    }, 2800);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText("concierge@aryanhotel.com");
      showToast("Concierge email copied");
    } catch {
      showToast("concierge@aryanhotel.com");
    }
  }, [showToast]);

  const handleOpenReserveWithRoom = useCallback((room?: RoomType) => {
    if (room) {
      setReserveRoom(room);
    }
    setReserveOpen(true);
  }, []);

  return (
    <>
      <Navbar
        visible={introDone}
        onOpenReserve={() => handleOpenReserveWithRoom(reserveRoom)}
      />

      <main>
        <HeroSection
          onIntroComplete={handleIntroComplete}
          searchQuery={searchQuery}
          onChangeSearch={setSearchQuery}
          onQuickReserve={() => handleOpenReserveWithRoom(reserveRoom)}
        />

        <SpacesShowcase />

        <RoomsCollection
          onBookRoom={(room) => handleOpenReserveWithRoom(room)}
          onViewRoom={(room) => setDetailRoom(room)}
        />

        <AmenitiesAndSanctuary />

        <FaqSection
          onCopyEmail={handleCopyEmail}
          onOpenReserve={() => handleOpenReserveWithRoom(reserveRoom)}
        />
      </main>

      <Footer
        onOpenReserve={() => handleOpenReserveWithRoom(reserveRoom)}
        onCopyEmail={handleCopyEmail}
      />

      <RoomDetailModal
        room={detailRoom}
        onClose={() => setDetailRoom(null)}
        onReserve={(room) => handleOpenReserveWithRoom(room)}
      />

      <ReservationModal
        open={reserveOpen}
        initialRoom={reserveRoom}
        searchQuery={searchQuery}
        onChangeSearch={setSearchQuery}
        onClose={() => setReserveOpen(false)}
      />

      <Toast message={toastMsg} />
    </>
  );
}
