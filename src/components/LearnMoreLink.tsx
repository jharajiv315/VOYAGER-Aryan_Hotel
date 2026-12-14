import React from "react";

interface LearnMoreButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  className?: string;
  variant?: "outline" | "ghost" | "light" | "dark";
}

export function LearnMoreButton({
  label,
  onClick,
  href,
  className = "",
  variant = "outline",
}: LearnMoreButtonProps) {
  const baseStyles =
    variant === "outline"
      ? "btn-sweep btn-sweep--light px-5 py-2.5 text-xs font-medium rounded-full"
      : variant === "dark"
      ? "btn-sweep btn-sweep--dark px-6 py-3 text-xs font-medium rounded-full"
      : variant === "light"
      ? "btn-sweep btn-sweep--hero-light px-6 py-3 text-xs font-medium rounded-full shadow-sm"
      : "text-[#1B1917] hover:text-[#5C564E] py-1 text-xs font-medium";

  const icon = (
    <span className="t-learn-chevron ml-2 items-center" aria-hidden="true">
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
        <path className="t-learn-arm t-learn-arm-top" d="M6 4L10 8" />
        <path className="t-learn-arm t-learn-arm-bot" d="M10 8L6 12" />
      </svg>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`t-learn inline-flex items-center justify-center cursor-pointer ${baseStyles} ${className}`}
      >
        <span>{label}</span>
        {icon}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`t-learn inline-flex items-center justify-center cursor-pointer ${baseStyles} ${className}`}
    >
      <span>{label}</span>
      {icon}
    </button>
  );
}
