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
      className="fixed bottom-6 right-6 z-50 border border-[#2E2C29] bg-[#181817] px-5 py-3 text-[13px] font-normal text-[#F2EFE9]"
    >
      {message}
    </div>
  );
}
