"use client";

import React, { useEffect, useRef } from "react";
import { generate, GenerateOptions } from "@/lib/ui-generation.js";

interface GeneratedBlockProps {
  children: React.ReactNode;
  options?: GenerateOptions;
  className?: string;
  style?: React.CSSProperties;
  trigger?: "visible" | "mount";
  active?: boolean;
}

/**
 * Wraps an element with transitions-ui-generation (`text`, `small-text`, `generation`, etc.).
 * Waits for `document.fonts.ready` so glyph outlines match rendered webfonts accurately.
 */
export function GeneratedBlock({
  children,
  options,
  className = "",
  style,
  trigger = "visible",
  active = true,
}: GeneratedBlockProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const optionsRef = useRef(options);
  const playedRef = useRef(false);

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  useEffect(() => {
    if (!active || playedRef.current) return;
    const el = ref.current;
    if (!el) return;

    let cancelled = false;
    let cancelRun: (() => void) | null = null;

    const runEffect = async () => {
      try {
        await document.fonts.ready;
      } catch {
        // Fallback if fonts API unavailable
      }
      if (cancelled || !el || playedRef.current) return;
      playedRef.current = true;
      const run = generate(el, optionsRef.current);
      cancelRun = run.cancel;
    };

    if (trigger === "mount") {
      runEffect();
      return () => {
        cancelled = true;
        cancelRun?.();
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            runEffect();
            break;
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      cancelRun?.();
    };
  }, [active, trigger]);

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
}
