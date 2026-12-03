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
import WinterSnowfall from "./WinterSnowfall";
import ProjectModal from "@/components/ProjectModal";
import AllProjectsModal from "./AllProjectsModal";
import SkillsModal from "./SkillsModal";
import CertificationsModal from "./CertificationsModal";
import ContactModal from "./ContactModal";

const WINTER_TICKER =
  "❄️ PORTFOLIO_OS v1.1 // WINTER_BUILD // AMBIENT: -4°C // AUTONOMOUS AGENTS & GENAI SYSTEMS // FASTAPI + PGVECTOR + NEXT.JS // OPEN FOR HIGH-IMPACT ROLES // ";

export default function NeoPortfolio() {
  // Modal states
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentProjectIndex, setCurrentProjectIndex] = useState<number | null>(null);
  const [isAllProjectsOpen, setIsAllProjectsOpen] = useState(false);
  const [isSkillsOpen, setIsSkillsOpen] = useState(false);
  const [initialSkillFilter, setInitialSkillFilter] = useState<string | undefined>(undefined);
  const [isCertificationsOpen, setIsCertificationsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Theme states
  const [theme, setTheme] = useState<"winter" | "classic">("winter");
  const [snowEnabled, setSnowEnabled] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.body.style.backgroundColor = theme === "winter" ? "#E6F2FA" : "#F4F4EE";
  }, [theme]);

  // Smooth scroll handler
  const handleScrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Open / download resume
  const handleOpenResume = () => {
    const link = document.createElement("a");
    link.href = "/Anirudh S.pdf";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.download = "Anirudh S.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Open single project deep-dive modal
  const handleOpenProjectModal = (project: Project) => {
    const index = portfolioData.projects.findIndex((p) => p.slug === project.slug);
    setSelectedProject(project);
    setCurrentProjectIndex(index !== -1 ? index : 0);
  };

  // Navigate between projects inside ProjectModal
  const handleNavigateProject = (direction: "prev" | "next") => {
    if (currentProjectIndex === null) return;
    const total = portfolioData.projects.length;
    const nextIdx =
      direction === "next"
        ? (currentProjectIndex + 1) % total
        : (currentProjectIndex - 1 + total) % total;
    setCurrentProjectIndex(nextIdx);
    setSelectedProject(portfolioData.projects[nextIdx]);
  };

  const handleOpenSkills = (skillName?: string) => {
    setInitialSkillFilter(skillName);
    setIsSkillsOpen(true);
  };

  return (
    <div className="w-full min-h-screen py-4 sm:py-8 px-2 sm:px-4 md:px-6 flex flex-col items-center justify-center relative">
      {/* Cursor-Reactive Frost Sparks & Gentle Micro-Snow */}
      <WinterSnowfall enabled={theme === "winter" && snowEnabled} />

      {/* Neo-Brutalist Bento Outer Canvas */}
      <div className="w-full max-w-6xl bg-white border-[3px] border-[#0D0D0D] rounded-2xl sm:rounded-3xl shadow-[8px_8px_0px_0px_#0D0D0D] sm:shadow-[10px_10px_0px_0px_#0D0D0D] overflow-hidden flex flex-col relative z-10">
        {/* Row 1: Navbar */}
        <NeoNavbar
          onOpenContact={() => setIsContactOpen(true)}
          onOpenSkills={() => handleOpenSkills()}
          onOpenResearch={() => setIsCertificationsOpen(true)}
          onScrollTo={handleScrollTo}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === "winter" ? "classic" : "winter"))}
          snowEnabled={snowEnabled}
          onToggleSnow={() => setSnowEnabled((prev) => !prev)}
        />

        {/* Winter Status Marquee Strip */}
        {theme === "winter" && (
          <div className="w-full bg-[#0F172A] text-[#BAE6FD] border-b-[2.5px] border-[#0D0D0D] h-7 flex items-center overflow-hidden select-none">
            <motion.div
              className="flex whitespace-nowrap font-mono text-[10px] sm:text-[11px] font-bold tracking-widest uppercase"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            >
              <span className="pr-4">{WINTER_TICKER}</span>
              <span className="pr-4">{WINTER_TICKER}</span>
            </motion.div>
          </div>
        )}

        {/* Row 2: Hero Split */}
        <NeoHero
          onViewWork={() => handleScrollTo("projects")}
          onOpenResume={handleOpenResume}
          onOpenContact={() => setIsContactOpen(true)}
          theme={theme}
        />

        {/* Row 3: Skills Strip */}
        <NeoSkillsStrip onOpenSkills={handleOpenSkills} theme={theme} />

        {/* Row 4: Middle Bento (Featured Projects Carousel + Certifications) */}
        <NeoMiddleBento
          onOpenProjectModal={handleOpenProjectModal}
          onOpenAllProjects={() => setIsAllProjectsOpen(true)}
          onOpenCertifications={() => setIsCertificationsOpen(true)}
          theme={theme}
        />

        {/* Row 5: Bottom Bento (Experience Timeline + Let's Build CTA) */}
        <NeoBottomBento
          onOpenResume={handleOpenResume}
          onOpenContact={() => setIsContactOpen(true)}
          theme={theme}
        />

        {/* Row 6: Footer */}
        <NeoFooter onOpenContact={() => setIsContactOpen(true)} theme={theme} />
      </div>

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        currentIndex={currentProjectIndex}
        totalProjects={portfolioData.projects.length}
        onClose={() => {
          setSelectedProject(null);
          setCurrentProjectIndex(null);
        }}
        onNavigate={handleNavigateProject}
      />

      <AllProjectsModal
        isOpen={isAllProjectsOpen}
        onClose={() => setIsAllProjectsOpen(false)}
        onSelectProject={(project) => handleOpenProjectModal(project)}
      />

      <SkillsModal
        isOpen={isSkillsOpen}
        onClose={() => setIsSkillsOpen(false)}
        initialSkill={initialSkillFilter}
      />

      <CertificationsModal
        isOpen={isCertificationsOpen}
        onClose={() => setIsCertificationsOpen(false)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
