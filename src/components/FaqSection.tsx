"use client";

import React, { useState } from "react";
import { FAQS } from "@/data/hotel";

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
    <section
      id="faq"
      className="bg-[#111111] py-12 sm:py-20 lg:py-28 border-t border-[#2E2C29]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="font-editorial text-[clamp(2rem,3.4vw,2.8rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#F2EFE9]">
              Arrival Notes
            </h2>
            <p className="mt-4 max-w-[36ch] text-[15px] leading-[1.65] text-[#9E9A93]">
              Check-in hours, airport transfers, and direct reservation terms.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenReserve}
                className="btn-primary-bone cursor-pointer"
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
          <div className="lg:col-span-8 divide-y divide-[#2E2C29] border-y border-[#2E2C29]">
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
                    className="cursor-pointer flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-300 hover:text-[#F2EFE9]"
                  >
                    <span className="font-editorial text-[20px] sm:text-[22px] font-normal text-[#F2EFE9]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[18px] font-normal text-[#9E9A93] tabular-nums shrink-0"
                    >
                      {isOpen ? "\u2212" : "+"}
                    </span>
                  </button>

                  <div className="acc-body">
                    <div className="acc-body-inner">
                      <p className="pb-6 max-w-[60ch] text-[15px] leading-[1.65] text-[#9E9A93]">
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
