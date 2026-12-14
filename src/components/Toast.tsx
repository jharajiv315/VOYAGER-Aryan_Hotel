"use client";

import React from "react";
import { Check } from "lucide-react";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`t-toast fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-[#D8CFC0] bg-[#1B1917] px-4 py-2.5 text-xs font-medium text-white shadow-elevated ${
        message ? "is-open" : ""
      }`}
    >
      <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
