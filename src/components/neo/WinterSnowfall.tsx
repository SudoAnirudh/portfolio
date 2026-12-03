"use client";
import React from "react";

interface Flake {
  id: number;
  left: string;
  glyph: "+" | "❄" | "▪" | "✦";
  color: string;
  size: string;
  duration: string;
  delay: string;
  opacity: number;
}

const FLAKES: Flake[] = [
  { id: 1, left: "3%", glyph: "❄", color: "#38BDF8", size: "13px", duration: "12s", delay: "-1s", opacity: 0.75 },
  { id: 2, left: "9%", glyph: "+", color: "#0D0D0D", size: "12px", duration: "15s", delay: "-4s", opacity: 0.35 },
  { id: 3, left: "16%", glyph: "▪", color: "#38BDF8", size: "10px", duration: "11s", delay: "-7s", opacity: 0.65 },
  { id: 4, left: "23%", glyph: "✦", color: "#1D4ED8", size: "11px", duration: "14s", delay: "-2s", opacity: 0.45 },
  { id: 5, left: "31%", glyph: "❄", color: "#7DD3FC", size: "14px", duration: "13s", delay: "-9s", opacity: 0.8 },
  { id: 6, left: "38%", glyph: "+", color: "#0D0D0D", size: "11px", duration: "16s", delay: "-5s", opacity: 0.3 },
  { id: 7, left: "45%", glyph: "▪", color: "#38BDF8", size: "9px", duration: "10.5s", delay: "-8s", opacity: 0.6 },
  { id: 8, left: "52%", glyph: "❄", color: "#1D4ED8", size: "13px", duration: "14.5s", delay: "-3s", opacity: 0.55 },
  { id: 9, left: "60%", glyph: "✦", color: "#38BDF8", size: "12px", duration: "11.5s", delay: "-6s", opacity: 0.7 },
  { id: 10, left: "67%", glyph: "+", color: "#0D0D0D", size: "12px", duration: "15.5s", delay: "-10s", opacity: 0.35 },
  { id: 11, left: "74%", glyph: "❄", color: "#38BDF8", size: "15px", duration: "12.5s", delay: "-2.5s", opacity: 0.8 },
  { id: 12, left: "81%", glyph: "▪", color: "#1D4ED8", size: "10px", duration: "13.5s", delay: "-6.5s", opacity: 0.5 },
  { id: 13, left: "88%", glyph: "✦", color: "#7DD3FC", size: "12px", duration: "11s", delay: "-4.5s", opacity: 0.75 },
  { id: 14, left: "95%", glyph: "❄", color: "#38BDF8", size: "13px", duration: "14s", delay: "-8.5s", opacity: 0.7 },
];

interface WinterSnowfallProps {
  enabled?: boolean;
}

export default function WinterSnowfall({ enabled = true }: WinterSnowfallProps) {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-30 motion-reduce:hidden"
    >
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className="winter-pixel-flake font-mono font-bold select-none"
          style={{
            left: flake.left,
            color: flake.color,
            fontSize: flake.size,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        >
          {flake.glyph}
        </span>
      ))}
    </div>
  );
}
