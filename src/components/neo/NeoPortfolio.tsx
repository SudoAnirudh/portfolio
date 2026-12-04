"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { portfolioData, Project } from "@/data/portfolio";
import NeoNavbar from "./NeoNavbar";
import NeoHero from "./NeoHero";
import NeoSkillsStrip from "./NeoSkillsStrip";
import NeoMiddleBento from "./NeoMiddleBento";
import NeoBottomBento from "./NeoBottomBento";
import NeoFooter from "./NeoFooter";
import HolidayOverlay from "./HolidayOverlay";
import HolidayStickers from "./HolidayStickers";
import ProjectModal from "../ProjectModal";
import AllProjectsModal from "./AllProjectsModal";
import SkillsModal from "./SkillsModal";
import CertificationsModal from "./CertificationsModal";
import ContactModal from "./ContactModal";

const HOLIDAY_STORAGE_KEY = "portfolio-holiday-overlay";
const HOLIDAY_TICKER =
  "HOLIDAY EDITION // SAME NEO-BRUTALIST PALETTE // FRAMER MOTION SNOWFALL + DRAGGABLE STICKERS // AI & FULL-STACK ENGINEER // ";

export default function NeoPortfolio() {
  // Modal states
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isAllProjectsOpen, setIsAllProjectsOpen] = useState(false);
  const [isSkillsOpen, setIsSkillsOpen] = useState(false);
  const [isCertsOpen, setIsCertsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Holiday overlay state (preserves base color palette)
  const [holidayEnabled, setHolidayEnabled] = useState<boolean>(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(HOLIDAY_STORAGE_KEY);
      if (saved === "false") {
        setHolidayEnabled(false);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (holidayEnabled) {
      root.setAttribute("data-theme", "holiday");
    } else {
      root.removeAttribute("data-theme");
    }
    try {
      window.localStorage.setItem(HOLIDAY_STORAGE_KEY, String(holidayEnabled));
    } catch {
      // Ignore storage access restrictions
    }
  }, [holidayEnabled]);

  // Split projects for Bento layout
  const featuredProjects = portfolioData.projects.slice(0, 3);
  const moreProjectsCount = Math.max(0, portfolioData.projects.length - 3);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="w-full min-h-screen py-4 sm:py-8 px-2 sm:px-4 md:px-6 flex flex-col items-center justify-center relative">
      {/* Framer Motion Geometric Snowfall Overlay */}
      <HolidayOverlay enabled={holidayEnabled} />

      {/* Neo-Brutalist Bento Outer Canvas */}
      <main
        className={`w-full max-w-[1220px] bg-[#E8E4D9] border-[3px] border-[#0D0D0D] shadow-[8px_8px_0px_#0D0D0D] overflow-hidden relative ${
          holidayEnabled ? "neo-frame-holiday" : ""
        }`}
      >
        {/* Row 1: Top Navbar */}
        <NeoNavbar
          onOpenContact={() => setIsContactOpen(true)}
          onNavigate={handleScrollTo}
          holidayEnabled={holidayEnabled}
          onToggleHoliday={() => setHolidayEnabled((prev) => !prev)}
        />

        {/* Optional Holiday Status Ticker (uses existing palette tokens) */}
        {holidayEnabled && (
          <div className="w-full bg-[#0D0D0D] text-[#FFE600] border-b-[2.5px] border-[#0D0D0D] h-7 flex items-center overflow-hidden select-none">
            <motion.div
              className="flex whitespace-nowrap font-mono text-[10px] sm:text-[11px] font-bold tracking-widest uppercase"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
            >
              <span className="pr-4">{HOLIDAY_TICKER}</span>
              <span className="pr-4">{HOLIDAY_TICKER}</span>
            </motion.div>
          </div>
        )}

        {/* Row 2: Hero Split + Draggable Holiday Stickers */}
        <div className="relative">
          <HolidayStickers enabled={holidayEnabled} />
          <NeoHero
            onViewWork={() => handleScrollTo("projects")}
            onOpenContact={() => setIsContactOpen(true)}
          />
        </div>

        {/* Row 3: Skills Strip */}
        <NeoSkillsStrip onOpenSkillsModal={() => setIsSkillsOpen(true)} />

        {/* Row 4: Experience + Featured Projects Bento */}
        <NeoMiddleBento
          featuredProjects={featuredProjects}
          moreProjectsCount={moreProjectsCount}
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenAllProjects={() => setIsAllProjectsOpen(true)}
        />

        {/* Row 5: About + Education + Certifications + Contact CTA */}
        <NeoBottomBento
          onOpenCerts={() => setIsCertsOpen(true)}
          onOpenContact={() => setIsContactOpen(true)}
        />

        {/* Row 6: Footer */}
        <NeoFooter />
      </main>

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <AllProjectsModal
        isOpen={isAllProjectsOpen}
        projects={portfolioData.projects}
        onClose={() => setIsAllProjectsOpen(false)}
        onSelectProject={(project) => setSelectedProject(project)}
      />

      <SkillsModal
        isOpen={isSkillsOpen}
        onClose={() => setIsSkillsOpen(false)}
      />

      <CertificationsModal
        isOpen={isCertsOpen}
        onClose={() => setIsCertsOpen(false)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
