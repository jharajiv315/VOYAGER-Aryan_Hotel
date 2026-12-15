"use client";

import React from "react";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 rounded-[6px] border border-[#E4DFD6] bg-white px-5 py-3 text-[13px] font-medium text-[#1A1918] shadow-[0_8px_24px_rgba(26,25,24,0.08)]"
    >
      {message}
    </div>
  );
}
