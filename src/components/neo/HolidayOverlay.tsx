"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface HolidayOverlayProps {
  enabled: boolean;
}

interface FlakeConfig {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  shape: "square" | "plus" | "diamond";
  color: string;
  opacity: number;
}

const FLAKES: FlakeConfig[] = [
  { id: 1, left: "4%", size: 8, duration: 11, delay: 0.2, drift: 18, shape: "square", color: "#FFFFFF", opacity: 0.9 },
  { id: 2, left: "11%", size: 10, duration: 14, delay: 2.1, drift: -22, shape: "plus", color: "#FF3B30", opacity: 0.8 },
  { id: 3, left: "18%", size: 6, duration: 9.5, delay: 4.0, drift: 14, shape: "diamond", color: "#FFE600", opacity: 0.85 },
  { id: 4, left: "26%", size: 9, duration: 13, delay: 1.1, drift: -16, shape: "square", color: "#FFFFFF", opacity: 0.85 },
  { id: 5, left: "33%", size: 7, duration: 10.5, delay: 3.4, drift: 20, shape: "square", color: "#00D084", opacity: 0.75 },
  { id: 6, left: "41%", size: 11, duration: 15, delay: 0.8, drift: -24, shape: "plus", color: "#FFFFFF", opacity: 0.9 },
  { id: 7, left: "49%", size: 6, duration: 9, delay: 5.2, drift: 12, shape: "diamond", color: "#FF3B30", opacity: 0.75 },
  { id: 8, left: "57%", size: 8, duration: 12.5, delay: 1.9, drift: -15, shape: "square", color: "#FFE600", opacity: 0.85 },
  { id: 9, left: "64%", size: 10, duration: 13.5, delay: 3.7, drift: 22, shape: "plus", color: "#FFFFFF", opacity: 0.9 },
  { id: 10, left: "72%", size: 7, duration: 10, delay: 0.5, drift: -18, shape: "square", color: "#00D084", opacity: 0.75 },
  { id: 11, left: "79%", size: 9, duration: 14.5, delay: 2.8, drift: 16, shape: "diamond", color: "#FFFFFF", opacity: 0.85 },
  { id: 12, left: "86%", size: 8, duration: 11.5, delay: 4.5, drift: -20, shape: "square", color: "#FF3B30", opacity: 0.8 },
  { id: 13, left: "93%", size: 10, duration: 12, delay: 1.5, drift: 15, shape: "plus", color: "#FFE600", opacity: 0.85 },
  { id: 14, left: "15%", size: 7, duration: 12.8, delay: 6.1, drift: -14, shape: "square", color: "#FFFFFF", opacity: 0.8 },
  { id: 15, left: "53%", size: 8, duration: 11.2, delay: 5.8, drift: 19, shape: "diamond", color: "#FFFFFF", opacity: 0.85 },
  { id: 16, left: "83%", size: 6, duration: 9.8, delay: 6.7, drift: -12, shape: "square", color: "#00D084", opacity: 0.75 },
];

export default function HolidayOverlay({ enabled }: HolidayOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!enabled || !mounted || prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40 overflow-hidden select-none"
    >
      {FLAKES.map((flake) => (
        <motion.div
          key={flake.id}
          initial={{ y: -24, x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: "105vh",
            x: [0, flake.drift, -flake.drift * 0.6, 0],
            rotate: flake.shape === "diamond" ? [45, 225] : [0, 180],
            opacity: [0, flake.opacity, flake.opacity, 0],
          }}
          transition={{
            y: {
              duration: flake.duration,
              repeat: Infinity,
              delay: flake.delay,
              ease: "linear",
            },
            x: {
              duration: flake.duration * 0.75,
              repeat: Infinity,
              repeatType: "mirror",
              delay: flake.delay,
              ease: "easeInOut",
            },
            rotate: {
              duration: flake.duration,
              repeat: Infinity,
              delay: flake.delay,
              ease: "linear",
            },
            opacity: {
              duration: flake.duration,
              repeat: Infinity,
              delay: flake.delay,
              times: [0, 0.08, 0.9, 1],
              ease: "linear",
            },
          }}
          style={{
            position: "absolute",
            top: 0,
            left: flake.left,
            width: flake.size,
            height: flake.size,
            willChange: "transform",
          }}
        >
          {flake.shape === "plus" ? (
            <svg
              viewBox="0 0 12 12"
              width={flake.size}
              height={flake.size}
              className="overflow-visible"
            >
              <path
                d="M4 0H8V4H12V8H8V12H4V8H0V4H4V0Z"
                fill={flake.color}
                stroke="#0D0D0D"
                strokeWidth="1.5"
              />
            </svg>
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: flake.color,
                border: "1.5px solid #0D0D0D",
                boxShadow: "1.5px 1.5px 0px #0D0D0D",
                transform: flake.shape === "diamond" ? "rotate(45deg)" : undefined,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
