"use client";
import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Code2, Snowflake, Sun } from "lucide-react";

interface NeoNavbarProps {
  onOpenContact: () => void;
  onOpenSkills: () => void;
  onOpenResearch: () => void;
  onScrollTo: (sectionId: string) => void;
  theme: "winter" | "classic";
  onToggleTheme: () => void;
  snowEnabled: boolean;
  onToggleSnow: () => void;
}

export const NeoNavbar: React.FC<NeoNavbarProps> = ({
  onOpenContact,
  onOpenSkills,
  onOpenResearch,
  onScrollTo,
  theme,
  onToggleTheme,
  snowEnabled,
  onToggleSnow,
}) => {
  const isWinter = theme === "winter";
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="w-full bg-white border-b-[2.5px] border-[#0D0D0D] sticky top-0 z-40">
      <div className="flex items-center justify-between h-14 sm:h-16 px-3 sm:px-6">
        {/* Left Badge: ANIRUDH S */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onScrollTo("hero")}
          className={`${
            isWinter ? "bg-[#38BDF8]" : "bg-[#B5E635]"
          } text-[#0D0D0D] border-[2.2px] border-[#0D0D0D] px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-none shadow-[2px_2px_0px_0px_#0D0D0D] font-mono font-bold text-xs sm:text-sm tracking-wider uppercase flex items-center gap-1.5 cursor-pointer select-none transition-colors`}
        >
          {isWinter ? (
            <Snowflake className="w-4 h-4 stroke-[2.5]" />
          ) : (
            <Code2 className="w-4 h-4 stroke-[2.5]" />
          )}
          <span>ANIRUDH S</span>
        </motion.div>

        {/* Center Navigation Links (Hidden on small screens, shown on md+) */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7 font-mono text-xs lg:text-sm font-bold tracking-wider text-[#0D0D0D]">
          <button
            onClick={() => onOpenSkills()}
            className={`${
              isWinter ? "hover:text-[#1D4ED8]" : "hover:text-[#6D4AFF]"
            } hover:underline decoration-2 underline-offset-4 cursor-pointer transition-colors`}
          >
            SKILLS
          </button>
          <button
            onClick={() => onScrollTo("projects")}
            className={`${
              isWinter ? "hover:text-[#1D4ED8]" : "hover:text-[#6D4AFF]"
            } hover:underline decoration-2 underline-offset-4 cursor-pointer transition-colors`}
          >
            PROJECTS
          </button>
          <button
            onClick={() => onScrollTo("experience")}
            className={`${
              isWinter ? "hover:text-[#1D4ED8]" : "hover:text-[#6D4AFF]"
            } hover:underline decoration-2 underline-offset-4 cursor-pointer transition-colors`}
          >
            EXPERIENCE
          </button>
          <button
            onClick={() => onScrollTo("certifications")}
            className={`${
              isWinter ? "hover:text-[#1D4ED8]" : "hover:text-[#6D4AFF]"
            } hover:underline decoration-2 underline-offset-4 cursor-pointer transition-colors`}
          >
            CERTIFICATIONS
          </button>
          <button
            onClick={onOpenResearch}
            className={`${
              isWinter ? "hover:text-[#1D4ED8]" : "hover:text-[#6D4AFF]"
            } hover:underline decoration-2 underline-offset-4 cursor-pointer transition-colors flex items-center gap-1`}
          >
            <span>RESEARCH</span>
            <span
              className={`text-[10px] ${
                isWinter ? "bg-[#38BDF8]" : "bg-[#B5E635]"
              } border border-black px-1 py-0.2 text-black font-mono`}
            >
              2025
            </span>
          </button>
        </nav>

        {/* Right Controls: Theme Switcher + Snow Toggle + CONTACT ME → */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <motion.button
            whileHover={{ x: -1, y: -1 }}
            whileTap={{ x: 1, y: 1 }}
            onClick={onToggleTheme}
            aria-label={isWinter ? "Switch to Classic theme" : "Switch to Winter theme"}
            title={isWinter ? "Switch to Classic Neo-Brutalist theme" : "Switch to Winter Edition"}
            className={`font-mono font-bold text-[11px] uppercase tracking-wider px-2.5 py-1.5 sm:py-2 border-[2.2px] border-[#0D0D0D] shadow-[2px_2px_0px_0px_#0D0D0D] flex items-center gap-1 cursor-pointer transition-colors ${
              isWinter
                ? "bg-[#E0F2FE] text-[#0D0D0D] hover:bg-[#BAE6FD]"
                : "bg-[#FFDE59] text-[#0D0D0D] hover:bg-yellow-300"
            }`}
          >
            {isWinter ? (
              <>
                <Snowflake className="w-3.5 h-3.5 stroke-[2.5] text-[#1D4ED8]" />
                <span className="hidden sm:inline">WINTER</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 stroke-[2.5]" />
                <span className="hidden sm:inline">CLASSIC</span>
              </>
            )}
          </motion.button>

          {isWinter && (
            <motion.button
              whileHover={{ x: -1, y: -1 }}
              whileTap={{ x: 1, y: 1 }}
              onClick={onToggleSnow}
              aria-label={snowEnabled ? "Pause frost cursor trail" : "Resume frost cursor trail"}
              title={snowEnabled ? "Frost Effects: ON" : "Frost Effects: OFF"}
              className={`font-mono font-bold text-[11px] uppercase px-2 py-1.5 sm:py-2 border-[2.2px] border-[#0D0D0D] shadow-[2px_2px_0px_0px_#0D0D0D] cursor-pointer transition-colors ${
                snowEnabled
                  ? "bg-[#0F172A] text-[#38BDF8]"
                  : "bg-white text-zinc-400"
              }`}
            >
              ❄
            </motion.button>
          )}

          <motion.button
            whileHover={{ x: -1, y: -1 }}
            whileTap={{ x: 2, y: 2 }}
            onClick={onOpenContact}
            className={`${
              isWinter ? "bg-[#1D4ED8]" : "bg-[#6D4AFF]"
            } text-white font-mono font-bold text-xs sm:text-sm uppercase tracking-wider px-3 sm:px-5 py-1.5 sm:py-2 border-[2.2px] border-[#0D0D0D] shadow-[3px_3px_0px_0px_#0D0D0D] active:shadow-[1px_1px_0px_0px_#0D0D0D] flex items-center gap-1.5 cursor-pointer transition-all`}
          >
            <span>CONTACT ME</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </motion.button>
        </div>
      </div>

      {/* Scroll-Driven Reading Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: "0%" }}
        className={`h-[3px] w-full ${isWinter ? "bg-[#38BDF8]" : "bg-[#B5E635]"}`}
      />
    </header>
  );
};

export default NeoNavbar;
