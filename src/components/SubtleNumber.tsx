"use client";

import React, { useEffect, useRef, useState } from "react";

interface SubtleNumberProps {
  value: number;
  prefix?: string;
  className?: string;
}

export function SubtleNumber({
  value,
  prefix = "$",
  className = "",
}: SubtleNumberProps) {
  const [display, setDisplay] = useState({
    curr: value,
    prev: value,
    dir: 1,
    animating: false,
  });
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const lastValueRef = useRef(value);

  useEffect(() => {
    if (lastValueRef.current === value) return;
    const prevVal = lastValueRef.current;
    const dir = value >= prevVal ? 1 : -1;
    lastValueRef.current = value;

    const frame = requestAnimationFrame(() => {
      setDisplay({ curr: value, prev: prevVal, dir, animating: false });
      requestAnimationFrame(() => {
        if (containerRef.current) {
          void containerRef.current.offsetHeight;
        }
        setDisplay({ curr: value, prev: prevVal, dir, animating: true });
      });
    });

    const timer = setTimeout(() => {
      setDisplay((s) => ({ ...s, prev: value, animating: false }));
    }, 480);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [value]);

  const prevStr = `${prefix}${display.prev.toLocaleString("en-US")}`;
  const currStr = `${prefix}${display.curr.toLocaleString("en-US")}`;
  const sameLength = prevStr.length === currStr.length;

  return (
    <span
      ref={containerRef}
      aria-label={currStr}
      style={{ "--subtle-dir": display.dir } as React.CSSProperties}
      className={`t-subtle-number ${display.animating ? "is-animating" : ""} ${className}`}
    >
      {[...currStr].map((ch, idx) => {
        if (
          !display.animating ||
          (sameLength && prevStr[idx] === ch)
        ) {
          return <React.Fragment key={idx}>{ch}</React.Fragment>;
        }
        return (
          <span key={`${idx}-${currStr}`} className="t-subtle-slot">
            {sameLength && prevStr[idx] && (
              <span className="t-subtle-old" aria-hidden="true">
                {prevStr[idx]}
              </span>
            )}
            <span className="t-subtle-new">{ch}</span>
          </span>
        );
      })}
    </span>
  );
}
