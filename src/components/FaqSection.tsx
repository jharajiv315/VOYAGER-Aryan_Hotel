"use client";

import React, { useState } from "react";
import { Copy } from "lucide-react";
import { FAQS } from "@/data/hotel";
import { GeneratedBlock } from "./GenerateEffects";

interface FaqSectionProps {
  onCopyEmail: () => void;
  onOpenReserve: () => void;
}

export function FaqSection({ onCopyEmail, onOpenReserve }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header + Concierge Card */}
          <div className="lg:col-span-5">
            <GeneratedBlock
              trigger="visible"
              options={{
                variant: "text",
                duration: 2100,
                fadeDelay: 80,
                fade: 90,
                fadeStagger: 35,
                fadeBy: "word",
                particles: true,
              }}
            >
              <h2 className="traced-heading text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08] text-[#111315]">
                Got Questions?
                <br />
                We&apos;re Here{" "}
                <span className="font-editorial italic font-normal text-[1.12em] tracking-[-0.015em]">
                  to Help
                </span>
                .
              </h2>
            </GeneratedBlock>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5E646E] max-w-[38ch]">
              Everything you need to know before arrival, from check-in hours to
              private Mercedes transfers.
            </p>

            <div className="mt-8 rounded-2xl bg-[#F5F5F7] p-6 transition-shadow duration-300 hover:shadow-soft">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#787F8A]">
                24-Hour Floor Desk
              </p>
              <p className="mt-1.5 text-lg font-medium tracking-[-0.015em] text-[#111315]">
                concierge@aryanhotel.com
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="btn-sweep btn-sweep--light cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenReserve}
                  className="btn-sweep btn-sweep--dark cursor-pointer inline-flex items-center rounded-full px-5 py-2 text-xs font-medium"
                >
                  <span>Book a Stay</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Transitions.dev Accordion */}
          <div className="lg:col-span-7 divide-y divide-[#E6E8EB] border-y border-[#E6E8EB]">
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="t-acc"
                  data-open={isOpen ? "true" : "false"}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(item.id)}
                    className="t-acc-head cursor-pointer flex w-full items-center justify-between gap-4 py-6 text-left group"
                  >
                    <span className="text-base sm:text-lg font-medium tracking-[-0.015em] text-[#111315] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                      {item.question}
                    </span>
                    <span
                      className={`t-acc-chevron shrink-0 flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-[#111315] bg-[#111315] text-white"
                          : "border-[#E6E8EB] bg-white text-[#111315] group-hover:border-[#111315]"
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
                      <p className="pb-6 pr-8 text-sm leading-relaxed text-[#5E646E]">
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
