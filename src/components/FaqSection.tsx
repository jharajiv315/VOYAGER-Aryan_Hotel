"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FAQS } from "@/data/hotel";

gsap.registerPlugin(ScrollTrigger);

interface FaqSectionProps {
  onCopyEmail: () => void;
  onOpenReserve: () => void;
}

export function FaqSection({ onCopyEmail, onOpenReserve }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".faq-reveal",
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="bg-white py-14 sm:py-22 lg:py-28 border-t border-[#E4DFD6]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-16">
        <div className="faq-reveal grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E714F]">
              Guest Services
            </p>
            <h2 className="mt-2.5 font-display-sans text-[clamp(1.85rem,3.2vw,2.6rem)] font-light leading-[1.12] tracking-[-0.025em] text-[#1A1918]">
              Arrival Notes
            </h2>
            <p className="mt-4 max-w-[36ch] text-[15px] leading-[1.65] text-[#64605A]">
              Check-in hours, airport transfers, and direct reservation terms.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenReserve}
                className="btn-primary-dark cursor-pointer"
              >
                Reserve
              </button>
              <button
                type="button"
                onClick={onCopyEmail}
                className="link-arrow cursor-pointer"
              >
                <span>concierge@aryanhotel.in</span>
                <span className="link-arrow-glyph" aria-hidden="true">
                  &rarr;
                </span>
              </button>
            </div>
          </div>

          {/* Full-Width Hairline Accordion with Simple + / - Indicator */}
          <div className="lg:col-span-8 divide-y divide-[#E4DFD6] border-y border-[#E4DFD6]">
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="acc-row"
                  data-open={isOpen ? "true" : "false"}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(item.id)}
                    className="cursor-pointer flex w-full items-center justify-between gap-6 py-5 sm:py-6 text-left transition-colors duration-200 hover:text-[#8E714F]"
                  >
                    <span className="font-display-sans text-[17px] sm:text-[19px] font-normal tracking-[-0.015em] text-[#1A1918]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[18px] font-normal text-[#64605A] tabular-nums shrink-0"
                    >
                      {isOpen ? "\u2212" : "+"}
                    </span>
                  </button>

                  <div className="acc-body">
                    <div className="acc-body-inner">
                      <p className="pb-6 max-w-[60ch] text-[15px] leading-[1.65] text-[#64605A]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
