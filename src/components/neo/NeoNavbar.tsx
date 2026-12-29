"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Code2, Menu, X, Bot } from "lucide-react";

interface NeoNavbarProps {
  onOpenContact: () => void;
  onOpenSkills: () => void;
  onOpenResearch: () => void;
  onScrollTo: (sectionId: string) => void;
}

export const NeoNavbar: React.FC<NeoNavbarProps> = ({
  onOpenContact,
  onOpenSkills,
  onOpenResearch,
  onScrollTo,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavAction = (action: () => void) => {
    setMenuOpen(false);
    action();
  };

  return (
    <header className="w-full bg-white border-b-[2.5px] border-[#0D0D0D] sticky top-0 z-40">
      <div className="flex items-center justify-between gap-2 h-14 sm:h-16 px-3 sm:px-6">
        {/* Left Badge: </> ANIRUDH S */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleNavAction(() => onScrollTo("hero"))}
          className="bg-[#B5E635] text-[#0D0D0D] border-[2.2px] border-[#0D0D0D] px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-none shadow-[2px_2px_0px_0px_#0D0D0D] font-mono font-bold text-xs sm:text-sm tracking-wider uppercase flex items-center gap-1.5 cursor-pointer select-none whitespace-nowrap shrink-0"
        >
          <Code2 className="w-4 h-4 stroke-[2.5] shrink-0" />
          <span>ANIRUDH S</span>
        </motion.button>

        {/* Center Navigation Links (Desktop lg+ to prevent 768px-862px collision) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-8 font-mono text-xs xl:text-sm font-bold tracking-wider text-[#0D0D0D]"
        >
          <button
            type="button"
            onClick={() => onOpenSkills()}
            className="hover:text-[#6D4AFF] hover:underline decoration-2 underline-offset-4 cursor-pointer transition-colors whitespace-nowrap"
          >
            SKILLS
          </button>
          <button
            type="button"
            onClick={() => onScrollTo("projects")}
            className="hover:text-[#6D4AFF] hover:underline decoration-2 underline-offset-4 cursor-pointer transition-colors whitespace-nowrap"
          >
            PROJECTS
          </button>
          <button
            type="button"
            onClick={() => onScrollTo("experience")}
            className="hover:text-[#6D4AFF] hover:underline decoration-2 underline-offset-4 cursor-pointer transition-colors whitespace-nowrap"
          >
            EXPERIENCE
          </button>
          <button
            type="button"
            onClick={() => onScrollTo("certifications")}
            className="hover:text-[#6D4AFF] hover:underline decoration-2 underline-offset-4 cursor-pointer transition-colors whitespace-nowrap"
          >
            CERTIFICATIONS
          </button>
          <button
            type="button"
            onClick={onOpenResearch}
            className="hover:text-[#6D4AFF] hover:underline decoration-2 underline-offset-4 cursor-pointer transition-colors flex items-center gap-1 whitespace-nowrap"
          >
            <span>RESEARCH</span>
            <span className="text-[10px] bg-[#B5E635] border border-black px-1 py-0.2 text-black font-mono">
              2025
            </span>
          </button>
        </nav>

        {/* Right Controls: AGENT (llms.txt) + CONTACT ME + Mobile/Tablet Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/llms.txt"
            target="_blank"
            rel="noopener noreferrer"
            title="Agent-readable dossier (llms.txt)"
            aria-label="Open machine-readable llms.txt"
            className="hidden sm:inline-flex items-center gap-1 bg-white hover:bg-[#FFDE59] text-[#0D0D0D] font-mono font-bold text-[11px] uppercase px-2.5 py-1.5 border-[2px] border-[#0D0D0D] shadow-[2px_2px_0px_0px_#0D0D0D] transition-colors whitespace-nowrap shrink-0"
          >
            <Bot className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>AGENT</span>
          </a>

          <motion.button
            type="button"
            whileHover={{ x: -1, y: -1 }}
            whileTap={{ x: 2, y: 2 }}
            onClick={onOpenContact}
            className="bg-[#6D4AFF] text-white font-mono font-bold text-xs sm:text-sm uppercase tracking-wider px-3 py-1.5 sm:px-4 sm:py-2 border-[2.2px] border-[#0D0D0D] shadow-[3px_3px_0px_0px_#0D0D0D] active:shadow-[1px_1px_0px_0px_#0D0D0D] flex items-center gap-1.5 cursor-pointer transition-all whitespace-nowrap shrink-0"
          >
            <span>CONTACT ME</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5] shrink-0" />
          </motion.button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="lg:hidden w-9 h-9 bg-white hover:bg-[#B5E635] text-[#0D0D0D] border-[2.2px] border-[#0D0D0D] shadow-[2px_2px_0px_0px_#0D0D0D] flex items-center justify-center cursor-pointer transition-colors shrink-0"
          >
            {menuOpen ? <X className="w-4 h-4 stroke-[2.5]" /> : <Menu className="w-4 h-4 stroke-[2.5]" />}
          </button>
        </div>
      </div>

      {/* Tablet / Mobile Dropdown Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile navigation"
            className="lg:hidden overflow-hidden bg-white border-t-[2px] border-[#0D0D0D]"
          >
            <div className="p-3 grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-xs font-bold uppercase">
              <button
                type="button"
                onClick={() => handleNavAction(() => onOpenSkills())}
                className="text-left px-3 py-2 border-[2px] border-[#0D0D0D] bg-[#F4F4EE] hover:bg-[#B5E635] cursor-pointer"
              >
                SKILLS
              </button>
              <button
                type="button"
                onClick={() => handleNavAction(() => onScrollTo("projects"))}
                className="text-left px-3 py-2 border-[2px] border-[#0D0D0D] bg-[#F4F4EE] hover:bg-[#B5E635] cursor-pointer"
              >
                PROJECTS
              </button>
              <button
                type="button"
                onClick={() => handleNavAction(() => onScrollTo("experience"))}
                className="text-left px-3 py-2 border-[2px] border-[#0D0D0D] bg-[#F4F4EE] hover:bg-[#B5E635] cursor-pointer"
              >
                EXPERIENCE
              </button>
              <button
                type="button"
                onClick={() => handleNavAction(() => onScrollTo("certifications"))}
                className="text-left px-3 py-2 border-[2px] border-[#0D0D0D] bg-[#F4F4EE] hover:bg-[#B5E635] cursor-pointer"
              >
                CERTIFICATIONS
              </button>
              <button
                type="button"
                onClick={() => handleNavAction(onOpenResearch)}
                className="text-left px-3 py-2 border-[2px] border-[#0D0D0D] bg-[#F4F4EE] hover:bg-[#B5E635] cursor-pointer flex items-center justify-between gap-1"
              >
                <span>RESEARCH</span>
                <span className="text-[9px] bg-[#B5E635] border border-black px-1">2025</span>
              </button>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="text-left px-3 py-2 border-[2px] border-[#0D0D0D] bg-[#FFDE59] hover:bg-yellow-300 flex items-center gap-1.5"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>LLMS.TXT</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default NeoNavbar;
