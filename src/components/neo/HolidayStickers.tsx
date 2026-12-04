"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface HolidayStickersProps {
  enabled: boolean;
}

interface StickerItem {
  id: string;
  label: string;
  sublabel: string;
  bg: string;
  text: string;
  rotate: number;
  positionClass: string;
}

const STICKERS: StickerItem[] = [
  {
    id: "dec-build",
    label: "DEC_2026 // SHIPPED",
    sublabel: "HOLIDAY BUILD",
    bg: "#FFE600",
    text: "#0D0D0D",
    rotate: -4,
    positionClass: "top-2 right-3 sm:right-6",
  },
  {
    id: "hot-cocoa",
    label: "100% CAFFEINE + CODE",
    sublabel: "NO SLEEP TILL PROD",
    bg: "#FF3B30",
    text: "#FFFFFF",
    rotate: 3,
    positionClass: "bottom-3 left-3 sm:left-6",
  },
  {
    id: "open-to-work",
    label: "HIRE ME FOR 2027",
    sublabel: "AI / FULL-STACK",
    bg: "#00D084",
    text: "#0D0D0D",
    rotate: -2.5,
    positionClass: "bottom-3 right-3 sm:right-6 hidden md:flex",
  },
];

export default function HolidayStickers({ enabled }: HolidayStickersProps) {
  const prefersReducedMotion = useReducedMotion();

  if (!enabled) {
    return null;
  }

  return (
    <div
      aria-label="Seasonal holiday stickers"
      className="pointer-events-none select-none"
    >
      {STICKERS.map((sticker) => (
        <motion.div
          key={sticker.id}
          drag={!prefersReducedMotion}
          dragConstraints={{ left: -40, right: 40, top: -30, bottom: 30 }}
          dragElastic={0.2}
          initial={{ scale: 0.7, opacity: 0, rotate: sticker.rotate * 2 }}
          animate={{ scale: 1, opacity: 1, rotate: sticker.rotate }}
          whileHover={
            prefersReducedMotion
              ? undefined
              : {
                  scale: 1.07,
                  rotate: sticker.rotate > 0 ? sticker.rotate + 3 : sticker.rotate - 3,
                  transition: { type: "spring", stiffness: 420, damping: 18 },
                }
          }
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96, cursor: "grabbing" }}
          title="Drag sticker"
          style={{
            backgroundColor: sticker.bg,
            color: sticker.text,
          }}
          className={`pointer-events-auto cursor-grab absolute z-30 ${sticker.positionClass} flex flex-col items-start px-2.5 py-1.5 border-[2.5px] border-[#0D0D0D] shadow-[3px_3px_0px_#0D0D0D] font-mono leading-tight`}
        >
          <span className="text-[9px] font-bold tracking-widest opacity-85 uppercase">
            {sticker.sublabel}
          </span>
          <span className="text-[11px] sm:text-xs font-extrabold tracking-tight uppercase">
            {sticker.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
