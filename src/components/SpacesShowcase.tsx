"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ARC_CARDS = [
  {
    id: "arc-1",
    title: "Oak Suite Corner",
    meta: "Floors 2–4",
    image: "/images/story-1.jpg",
    baseY: 32,
    baseRotate: -5.5,
    clusterX: 210,
  },
  {
    id: "arc-2",
    title: "Deluxe King",
    meta: "34 m² · Courtyard",
    image: "/images/room-deluxe.jpg",
    baseY: 12,
    baseRotate: -2.6,
    clusterX: 105,
  },
  {
    id: "arc-3",
    title: "The Conservatory",
    meta: "Skylit Dining",
    image: "/images/story-2.jpg",
    baseY: 0,
    baseRotate: 0,
    clusterX: 0,
  },
  {
    id: "arc-4",
    title: "Corner Soaking Tub",
    meta: "72 m² · Skyline",
    image: "/images/room-corner.jpg",
    baseY: 12,
    baseRotate: 2.6,
    clusterX: -105,
  },
  {
    id: "arc-5",
    title: "Basalt Lap Pool",
    meta: "Level B1 · 28°C",
    image: "/images/sanctuary-pool.jpg",
    baseY: 32,
    baseRotate: 5.5,
    clusterX: -210,
  },
];

export function SpacesShowcase() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const leftCardRef = useRef<HTMLDivElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);
  const leftMediaRef = useRef<HTMLDivElement | null>(null);
  const rightTopRef = useRef<HTMLDivElement | null>(null);
  const rightBotRef = useRef<HTMLDivElement | null>(null);
  const arcHeaderRef = useRef<HTMLDivElement | null>(null);
  const arcTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Opposing Card Drift (Desktop lg+ only so mobile stacked cards never overlap)
        mm.add("(min-width: 1024px)", () => {
          if (leftCardRef.current) {
            gsap.fromTo(
              leftCardRef.current,
              { y: 36 },
              {
                y: -18,
                ease: "none",
                scrollTrigger: {
                  trigger: "#spaces",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }

          if (rightColRef.current) {
            gsap.fromTo(
              rightColRef.current,
              { y: 56 },
              {
                y: -26,
                ease: "none",
                scrollTrigger: {
                  trigger: "#spaces",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        });

        if (leftMediaRef.current) {
          gsap.fromTo(
            leftMediaRef.current,
            { yPercent: -7, scale: 1.08 },
            {
              yPercent: 7,
              scale: 1.01,
              ease: "none",
              scrollTrigger: {
                trigger: "#spaces",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (rightTopRef.current) {
          gsap.fromTo(
            rightTopRef.current,
            { yPercent: 6, scale: 1.06 },
            {
              yPercent: -6,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "#spaces",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (rightBotRef.current) {
          gsap.fromTo(
            rightBotRef.current,
            { yPercent: 5, scale: 1.06 },
            {
              yPercent: -5,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "#spaces",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        // Apple Sticky Dwell + Scrubbed 2D Arc Fan-Out Chapter (/lets-scroll)
        mm.add("(min-width: 768px)", () => {
          const cards = gsap.utils.toArray<HTMLElement>(".arc-card");
          const arcTl = gsap.timeline({
            scrollTrigger: {
              trigger: ".arc-runway",
              start: "top 75%",
              end: "bottom bottom",
              scrub: true,
            },
          });

          if (arcHeaderRef.current) {
            arcTl.fromTo(
              arcHeaderRef.current,
              { y: 28, opacity: 0.3 },
              { y: 0, opacity: 1, ease: "power2.out", duration: 0.4 },
              0
            );
          }

          cards.forEach((card, idx) => {
            const item = ARC_CARDS[idx];
            if (!item) return;
            arcTl.fromTo(
              card,
              {
                x: item.clusterX,
                y: item.baseY + 80,
                rotate: 0,
                scale: 0.85,
                opacity: 0.5,
              },
              {
                x: 0,
                y: item.baseY,
                rotate: item.baseRotate,
                scale: 1,
                opacity: 1,
                ease: "power2.out",
                duration: 0.6,
              },
              0
            );
          });

          if (arcTrackRef.current) {
            arcTl.fromTo(
              arcTrackRef.current,
              { xPercent: 3.5 },
              {
                xPercent: -3.5,
                ease: "none",
                duration: 0.4,
              },
              0.6
            );
          }
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* Asymmetric Rounded Media Grid */}
      <section id="spaces" className="bg-white py-10 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#787F8A]">
                Architecture &amp; Light
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#111315]">
                Quiet spaces across{" "}
                <span className="font-editorial italic font-normal text-[1.12em] tracking-[-0.015em]">
                  ten floors
                </span>
                .
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5E646E] max-w-[36ch]">
              Built around a skylit limestone courtyard so every room stays
              bright by day and silent at night.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-start">
            <div
              ref={leftCardRef}
              className="group lg:col-span-7 relative h-[360px] sm:h-[520px] overflow-hidden rounded-[24px] bg-[#F5F5F7] shadow-soft transition-shadow duration-500 hover:shadow-elevated will-change-transform"
            >
              <div
                ref={leftMediaRef}
                className="absolute -inset-y-8 inset-x-0 will-change-transform"
              >
                <Image
                  src="/images/story-2.jpg"
                  alt="The Conservatory limestone arches and smoked oak dining tables"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0E1012]/75 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-90"
              />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/75">
                    East Courtyard &middot; 7:00 AM – 10:30 PM
                  </p>
                  <p className="mt-1 text-xl sm:text-2xl font-medium tracking-[-0.02em]">
                    The Conservatory Dining Room
                  </p>
                </div>
              </div>
            </div>

            <div
              ref={rightColRef}
              className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 will-change-transform"
            >
              <div className="group relative h-[240px] sm:h-[252px] overflow-hidden rounded-[24px] bg-[#F5F5F7] shadow-soft transition-shadow duration-500 hover:shadow-elevated">
                <div
                  ref={rightTopRef}
                  className="absolute -inset-y-6 inset-x-0 will-change-transform"
                >
                  <Image
                    src="/images/hero-lobby.jpg"
                    alt="Travertine arrival lounge with oatmeal linen chairs"
                    fill
                    sizes="(max-width: 1024px) 50vw, 38vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0E1012]/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 left-5 text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-white/75">
                    Ground Level
                  </p>
                  <p className="mt-0.5 text-lg font-medium tracking-[-0.02em]">
                    Travertine Arrival Lounge
                  </p>
                </div>
              </div>

              <div className="group relative h-[240px] sm:h-[252px] overflow-hidden rounded-[24px] bg-[#F5F5F7] shadow-soft transition-shadow duration-500 hover:shadow-elevated">
                <div
                  ref={rightBotRef}
                  className="absolute -inset-y-6 inset-x-0 will-change-transform"
                >
                  <Image
                    src="/images/story-1.jpg"
                    alt="Fluted oak suite headboard and travertine bedside"
                    fill
                    sizes="(max-width: 1024px) 50vw, 38vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0E1012]/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 left-5 text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-white/75">
                    Floors 2–10
                  </p>
                  <p className="mt-0.5 text-lg font-medium tracking-[-0.02em]">
                    Smoked Oak &amp; Belgian Linen
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apple Sticky Dwell Walkthrough + Scrubbed 2D Fanned Arc */}
      <section className="arc-runway relative bg-white lg:min-h-[160vh] py-10 sm:py-16 lg:py-24">
        <div className="lg:sticky lg:top-16 overflow-x-clip py-4 sm:py-12">
          <div
            ref={arcHeaderRef}
            className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 text-center will-change-transform"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#787F8A]">
              Inside Aryan Hotel
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#111315] max-w-xl mx-auto leading-[1.08]">
              Calm Materials,{" "}
              <span className="font-editorial italic font-normal text-[1.1em] tracking-[-0.015em]">
                Measured
              </span>{" "}
              Proportions.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5E646E] max-w-md mx-auto leading-relaxed">
              Every suite, lounge, and subterranean pool shares the same honest
              stone, timber, and quiet daylight.
            </p>
          </div>

          <div className="mt-10 sm:mt-14 pb-6 md:pb-10">
            <div
              ref={arcTrackRef}
              className="mx-auto flex max-w-[1440px] items-center justify-start md:justify-center gap-3.5 sm:gap-5 px-5 md:px-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none no-scrollbar will-change-transform"
            >
              {ARC_CARDS.map((card, i) => (
                <div
                  key={card.id}
                  style={
                    {
                      "--arc-y": `${card.baseY}px`,
                      "--arc-rot": `${card.baseRotate}deg`,
                    } as React.CSSProperties
                  }
                  className={`arc-card group relative shrink-0 snap-center overflow-hidden rounded-[22px] bg-[#F5F5F7] shadow-soft transition-shadow duration-500 hover:shadow-elevated will-change-transform md:[transform:translateY(var(--arc-y))_rotate(var(--arc-rot))] ${
                    i === 0 || i === 4
                      ? "w-[72vw] max-w-[260px] h-[310px] md:w-[180px] lg:w-[220px] md:h-[250px] lg:h-[300px]"
                      : i === 2
                      ? "w-[72vw] max-w-[260px] h-[310px] md:w-[240px] lg:w-[270px] md:h-[320px] lg:h-[360px]"
                      : "w-[72vw] max-w-[260px] h-[310px] md:w-[210px] lg:w-[240px] md:h-[290px] lg:h-[320px]"
                  }`}
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 72vw, 270px"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0E1012]/75 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 text-left text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
                    <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-white/75">
                      {card.meta}
                    </p>
                    <p className="mt-0.5 text-sm font-medium tracking-[-0.01em]">
                      {card.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-[#8A9099] md:hidden">
              Swipe to explore spaces &rarr;
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
