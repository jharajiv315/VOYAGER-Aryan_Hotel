"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Copy } from "lucide-react";
import { FAQS } from "@/data/hotel";
import { GeneratedBlock } from "./GenerateEffects";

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
          ".faq-row",
          { opacity: 0.01, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.04,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: ".faq-list",
              start: "top 94%",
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
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 380);
  };

  return (
    <section ref={sectionRef} id="faq" className="bg-[#F4EFE6] py-14 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header + Concierge Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <GeneratedBlock
              trigger="visible"
              options={{
                variant: "text",
                duration: 1650,
                fadeDelay: 60,
                fade: 90,
                fadeStagger: 45,
                fadeBy: "word",
                particles: true,
              }}
            >
              <h2 className="traced-heading text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08] text-[#1B1917]">
                Got Questions?
                <br />
                We&apos;re Here{" "}
                <span className="font-editorial italic font-normal text-[1.12em] tracking-[-0.015em]">
                  to Help
                </span>
                .
              </h2>
            </GeneratedBlock>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5C564E] max-w-[38ch]">
              Everything you need to know before arrival, from check-in hours to
              private Mercedes transfers.
            </p>

            <div className="mt-8 border-t border-[#1B1917]/14 pt-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#827A70]">
                24-Hour Floor Desk
              </p>
              <p className="mt-1.5 text-base sm:text-lg font-medium tracking-[-0.015em] text-[#1B1917] break-all sm:break-normal">
                concierge@aryanhotel.com
              </p>
              <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="btn-sweep btn-sweep--light cursor-pointer inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 sm:py-2 text-xs font-medium"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenReserve}
                  className="btn-sweep btn-sweep--dark cursor-pointer inline-flex items-center justify-center rounded-full px-5 py-2.5 sm:py-2 text-xs font-medium"
                >
                  <span>Book a Stay</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Transitions.dev Accordion with Apple Hover & Expand Craft */}
          <div className="faq-list lg:col-span-7 space-y-2">
            {FAQS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="t-acc faq-row border-b border-[#1B1917]/12"
                  data-open={isOpen ? "true" : "false"}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(item.id)}
                    className="t-acc-head cursor-pointer flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-5 sm:py-6 text-left group"
                  >
                    <div className="flex items-baseline gap-3.5 sm:gap-4 pr-2">
                      <span
                        className={`text-xs font-medium tabular-nums transition-colors duration-200 ${
                          isOpen
                            ? "text-[#1B1917]"
                            : "text-[#827A70] group-hover:text-[#1B1917]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-base sm:text-[18px] font-medium tracking-[-0.015em] text-[#1B1917] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`t-acc-chevron shrink-0 flex h-9 w-9 items-center justify-center rounded-full border transition-transform duration-200 group-hover:scale-105 group-active:scale-95 ${
                        isOpen
                          ? "border-[#1B1917] bg-[#1B1917] text-white"
                          : "border-[#D0D4DA] bg-[#F4EFE6] text-[#1B1917] group-hover:border-[#1B1917] group-hover:bg-[#1B1917] group-hover:text-white"
                      }`}
                      aria-hidden="true"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 6.5L8 10.5L12 6.5" />
                      </svg>
                    </span>
                  </button>
                  <div className="t-acc-panel">
                    <div className="t-acc-panel-inner">
                      <p className="px-5 sm:px-6 sm:pl-14 pb-5 sm:pb-6 sm:pr-10 text-sm leading-relaxed text-[#5C564E]">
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
