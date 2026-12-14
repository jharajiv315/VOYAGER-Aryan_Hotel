"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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

gsap.registerPlugin(ScrollTrigger);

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
  const lenisRef = useRef<Lenis | null>(null);

  // Apple-smooth inertia scrolling synced with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      anchors: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      clearTimeout(refreshTimer);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause background smooth scroll when a modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (detailRoom || reserveOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [detailRoom, reserveOpen]);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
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
