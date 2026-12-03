"use client";
import React from "react";

interface Snowflake {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
}

const SNOWFLAKES: Snowflake[] = [
  { id: 1, left: "4%", size: 6, duration: "11s", delay: "0s", opacity: 0.7 },
  { id: 2, left: "11%", size: 4, duration: "14s", delay: "-3s", opacity: 0.5 },
  { id: 3, left: "18%", size: 7, duration: "10s", delay: "-6s", opacity: 0.8 },
  { id: 4, left: "25%", size: 5, duration: "13s", delay: "-2s", opacity: 0.6 },
  { id: 5, left: "32%", size: 8, duration: "12s", delay: "-8s", opacity: 0.75 },
  { id: 6, left: "39%", size: 4, duration: "15s", delay: "-4s", opacity: 0.45 },
  { id: 7, left: "46%", size: 6, duration: "11s", delay: "-7s", opacity: 0.7 },
  { id: 8, left: "53%", size: 5, duration: "14s", delay: "-1s", opacity: 0.55 },
  { id: 9, left: "61%", size: 7, duration: "10.5s", delay: "-5s", opacity: 0.8 },
  { id: 10, left: "68%", size: 4, duration: "16s", delay: "-9s", opacity: 0.5 },
  { id: 11, left: "75%", size: 6, duration: "12.5s", delay: "-2.5s", opacity: 0.65 },
  { id: 12, left: "82%", size: 8, duration: "11.5s", delay: "-6.5s", opacity: 0.75 },
  { id: 13, left: "89%", size: 5, duration: "13.5s", delay: "-3.5s", opacity: 0.6 },
  { id: 14, left: "95%", size: 6, duration: "12s", delay: "-7.5s", opacity: 0.7 },
];

export default function WinterSnowfall() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-40 motion-reduce:hidden"
    >
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="winter-snowflake"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        />
      ))}
    </div>
  );
}
