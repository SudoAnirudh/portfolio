"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

/**
 * Thick-inked Neo-Brutalist snowdrift & icicle trim for top edges of Bento panels.
 */
export const SnowCapEdge: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 400 28"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`w-full h-5 sm:h-6 pointer-events-none select-none ${className}`}
  >
    <path
      d="M0,0 L400,0 L400,10 C385,18 372,8 358,14 C344,20 335,26 328,14 C320,6 305,16 290,12 C275,8 265,24 256,14 C246,6 232,16 218,12 C202,8 190,25 180,14 C170,6 154,18 140,12 C125,6 112,22 102,13 C90,5 76,16 62,12 C48,8 36,24 26,14 C18,6 8,14 0,10 Z"
      fill="#FFFFFF"
      stroke="#0D0D0D"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M14,4 Q30,9 46,5 M112,4 Q128,8 144,4 M218,4 Q236,9 252,4 M318,4 Q336,8 354,4"
      fill="none"
      stroke="#BAE6FD"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Custom Neo-Brutalist Snowman mascot with interactive bounce/wave on hover or click.
 */
export const NeoSnowman: React.FC<{
  size?: number;
  className?: string;
  interactive?: boolean;
}> = ({ size = 96, className = "", interactive = false }) => {
  const [hopCount, setHopCount] = useState(0);

  return (
    <motion.div
      className={`select-none ${interactive ? "cursor-pointer pointer-events-auto" : "pointer-events-none"} ${className}`}
      animate={
        hopCount > 0
          ? { y: [0, -14, 0, -6, 0], rotate: [0, -8, 8, 0] }
          : { y: [0, -4, 0], rotate: [0, 1.5, -1.5, 0] }
      }
      transition={
        hopCount > 0
          ? { duration: 0.6, ease: "easeOut" }
          : { duration: 4, repeat: Infinity, ease: "easeInOut" }
      }
      whileHover={interactive ? { scale: 1.08, rotate: -4 } : undefined}
      onClick={interactive ? () => setHopCount((c) => c + 1) : undefined}
      title={interactive ? "Boop the snowman!" : undefined}
      style={{ width: size, height: size * 1.15 }}
    >
      <svg
        viewBox="0 0 100 115"
        aria-hidden="true"
        className="w-full h-full drop-shadow-[3px_3px_0px_#0D0D0D]"
      >
        {/* Stick Arms */}
        <motion.path
          d="M28,62 L8,48 M16,54 L10,42 M72,62 L92,48 M84,54 L90,42"
          stroke="#0D0D0D"
          strokeWidth="3.5"
          strokeLinecap="round"
          animate={{ rotate: [0, 4, -4, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "50px 62px" }}
        />
        {/* Bottom Snowball */}
        <circle cx="50" cy="82" r="24" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="3" />
        <path d="M35,92 A18,18 0 0,0 62,96" fill="none" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
        {/* Coal Buttons */}
        <circle cx="50" cy="76" r="2.5" fill="#0D0D0D" />
        <circle cx="50" cy="87" r="2.5" fill="#0D0D0D" />
        {/* Head Snowball */}
        <circle cx="50" cy="44" r="17" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="3" />
        {/* Eyes */}
        <circle cx="44" cy="40" r="2.2" fill="#0D0D0D" />
        <circle cx="56" cy="40" r="2.2" fill="#0D0D0D" />
        {/* Carrot Nose */}
        <polygon points="50,43 64,46 50,49" fill="#FB923C" stroke="#0D0D0D" strokeWidth="2" strokeLinejoin="round" />
        {/* Scarf */}
        <rect x="34" y="56" width="32" height="8" rx="3" fill="#38BDF8" stroke="#0D0D0D" strokeWidth="2.5" />
        <path d="M56,64 L64,79 L53,79 L49,64 Z" fill="#38BDF8" stroke="#0D0D0D" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Cobalt Beanie */}
        <path d="M34,34 C34,20 66,20 66,34 Z" fill="#1D4ED8" stroke="#0D0D0D" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="31" y="31" width="38" height="7" rx="2" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="2.5" />
        <circle cx="50" cy="18" r="5" fill="#38BDF8" stroke="#0D0D0D" strokeWidth="2.5" />
      </svg>
    </motion.div>
  );
};

/**
 * Geometric 6-point Neo-Brutalist Ice Crystal sticker with continuous slow rotation.
 */
export const NeoFrostCrystal: React.FC<{
  size?: number;
  color?: string;
  className?: string;
}> = ({ size = 96, color = "#38BDF8", className = "" }) => (
  <motion.div
    className={`pointer-events-none select-none ${className}`}
    animate={{ rotate: 360 }}
    transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
    style={{ width: size, height: size }}
  >
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="w-full h-full drop-shadow-[3px_3px_0px_#0D0D0D]"
    >
      <polygon
        points="50,4 58,28 82,16 70,40 96,50 70,60 82,84 58,72 50,96 42,72 18,84 30,60 4,50 30,40 18,16 42,28"
        fill={color}
        stroke="#0D0D0D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="50,28 60,42 72,50 60,58 50,72 40,58 28,50 40,42"
        fill="#FFFFFF"
        stroke="#0D0D0D"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="50" r="5" fill="#1D4ED8" stroke="#0D0D0D" strokeWidth="2" />
    </svg>
  </motion.div>
);

/**
 * Snow-dusted geometric pine trees with gentle wind sway.
 */
export const NeoWinterPines: React.FC<{ className?: string }> = ({ className = "" }) => (
  <motion.svg
    viewBox="0 0 120 68"
    aria-hidden="true"
    animate={{ rotate: [-1.5, 1.5, -1.5] }}
    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    style={{ transformOrigin: "60px 64px" }}
    className={`pointer-events-none select-none drop-shadow-[2px_2px_0px_#0D0D0D] ${className}`}
  >
    <rect x="26" y="54" width="6" height="10" fill="#78350F" stroke="#0D0D0D" strokeWidth="2" />
    <polygon points="29,18 10,54 48,54" fill="#0F766E" stroke="#0D0D0D" strokeWidth="2.5" strokeLinejoin="round" />
    <polygon points="29,18 20,35 29,32 38,35" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="2" strokeLinejoin="round" />

    <rect x="74" y="52" width="8" height="12" fill="#78350F" stroke="#0D0D0D" strokeWidth="2" />
    <polygon points="78,6 52,52 104,52" fill="#115E59" stroke="#0D0D0D" strokeWidth="2.5" strokeLinejoin="round" />
    <polygon points="78,6 65,28 78,24 91,28" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="2" strokeLinejoin="round" />
  </motion.svg>
);

/**
 * Steaming cozy hot-cocoa / chai mug badge with animated rising steam.
 */
export const NeoHotMug: React.FC<{ size?: number; className?: string }> = ({
  size = 48,
  className = "",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    aria-hidden="true"
    className={`pointer-events-none select-none drop-shadow-[2px_2px_0px_#0D0D0D] ${className}`}
  >
    {/* Animated Steam Wisps */}
    <motion.path
      d="M16,13 C14,9 18,7 16,4"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinecap="round"
      animate={{ y: [0, -3, 0], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.path
      d="M24,12 C22,8 26,6 24,3"
      fill="none"
      stroke="#BAE6FD"
      strokeWidth="2.5"
      strokeLinecap="round"
      animate={{ y: [0, -3.5, 0], opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
    />
    {/* Mug Handle */}
    <path d="M32,21 H37 C40,21 41,24 41,27 C41,30 40,33 37,33 H32" fill="none" stroke="#0D0D0D" strokeWidth="3" />
    {/* Mug Body */}
    <rect x="9" y="17" width="24" height="23" rx="3" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="2.5" />
    <rect x="9" y="24" width="24" height="7" fill="#38BDF8" stroke="#0D0D0D" strokeWidth="2" />
    <ellipse cx="21" cy="17" rx="12" ry="3" fill="#78350F" stroke="#0D0D0D" strokeWidth="2" />
  </svg>
);
