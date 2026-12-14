import React from "react";

interface AryanMarkProps {
  className?: string;
}

export function AryanMark({ className = "h-7 w-7" }: AryanMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8.5"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.25"
      />
      <path
        d="M10 23.5V15C10 11.686 12.686 9 16 9C19.314 9 22 11.686 22 15V23.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M12.75 18.75H19.25"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="16" cy="13.5" r="1.15" fill="currentColor" />
    </svg>
  );
}
