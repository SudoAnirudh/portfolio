"use client";

import React from "react";
import { motion } from "framer-motion";

interface NeoNavbarProps {
  onOpenContact: () => void;
  onNavigate: (sectionId: string) => void;
  holidayEnabled: boolean;
  onToggleHoliday: () => void;
}

export default function NeoNavbar({
  onOpenContact,
  onNavigate,
  holidayEnabled,
  onToggleHoliday,
}: NeoNavbarProps) {
  return (
    <header className="w-full bg-[#FFFFFF] border-b-[2.5px] border-[#0D0D0D] px-4 sm:px-6 py-3 flex items-center justify-between gap-2">
      {/* Brand Badge */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="flex items-center gap-2.5 group cursor-pointer text-left"
      >
        <div className="w-8 h-8 bg-[#0D0D0D] text-[#FFE600] flex items-center justify-center font-mono font-bold text-sm border-2 border-[#0D0D0D] group-hover:bg-[#FF3B30] group-hover:text-white transition-colors">
          AS
        </div>
        <span className="font-extrabold tracking-tight text-base sm:text-lg text-[#0D0D0D]">
          ANIRUDH.S
        </span>
      </button>

      {/* Center Nav Links */}
      <nav className="hidden md:flex items-center gap-6 font-mono text-xs font-bold uppercase tracking-wider">
        <button
          onClick={() => onNavigate("work")}
          className="hover:underline decoration-2 underline-offset-4 cursor-pointer"
        >
          Work
        </button>
        <button
          onClick={() => onNavigate("projects")}
          className="hover:underline decoration-2 underline-offset-4 cursor-pointer"
        >
          Projects
        </button>
        <button
          onClick={() => onNavigate("about")}
          className="hover:underline decoration-2 underline-offset-4 cursor-pointer"
        >
          About
        </button>
      </nav>

      {/* Right Action Cluster: Holiday Toggle + Hire CTA */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          role="switch"
          aria-checked={holidayEnabled}
          aria-label="Toggle holiday overlay theme"
          onClick={onToggleHoliday}
          className={`neo-btn px-2.5 sm:px-3 py-1.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors ${
            holidayEnabled
              ? "bg-[#FF3B30] text-white"
              : "bg-[#F6F4EE] text-[#0D0D0D] hover:bg-[#FFE600]"
          }`}
        >
          <span
            aria-hidden="true"
            className={`inline-block w-2 h-2 border border-[#0D0D0D] ${
              holidayEnabled ? "bg-[#FFE600]" : "bg-[#0D0D0D]"
            }`}
          />
          <motion.span
            key={holidayEnabled ? "on" : "off"}
            initial={{ y: -3, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.14 }}
          >
            {holidayEnabled ? "HOLIDAY: ON" : "HOLIDAY: OFF"}
          </motion.span>
        </button>

        <button
          onClick={onOpenContact}
          className="neo-btn bg-[#FFE600] text-[#0D0D0D] px-3 sm:px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[#00D084] border border-[#0D0D0D]" />
          Hire Me
        </button>
      </div>
    </header>
  );
}
