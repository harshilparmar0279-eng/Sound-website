"use client";

import React from "react";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

function RollingDigit({ digit }: { digit: string }) {
  const numeric = Number(digit);
  if (Number.isNaN(numeric)) {
    return <span>{digit}</span>;
  }

  return (
    <span className="relative inline-block h-[1.1em] w-[0.58em] overflow-hidden align-bottom">
      <span
        className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        style={{
          transform: `translate3d(0, -${numeric * 10}%, 0)`,
        }}
      >
        {DIGITS.map((d) => (
          <span
            key={d}
            className="flex h-[1.1em] items-center justify-center leading-none"
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export function OdometerCount({
  value,
  className = "",
}: {
  value: number;
  className?: string;
}) {
  const formatted = value.toLocaleString("en-US");

  return (
    <span
      className={`font-mono-num inline-flex items-baseline ${className}`}
      aria-label={formatted}
    >
      {formatted.split("").map((char, idx) =>
        /\d/.test(char) ? (
          <RollingDigit key={`${idx}-${formatted.length}`} digit={char} />
        ) : (
          <span key={`${idx}-${char}`} className="inline-block w-[0.28em] text-center">
            {char}
          </span>
        )
      )}
    </span>
  );
}
