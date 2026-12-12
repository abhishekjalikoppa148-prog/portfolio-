"use client";

import { useState } from "react";
import { CinematicLoader } from "@/components/CinematicLoader";
import { CustomCursor } from "@/components/CustomCursor";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { WorkspaceSection } from "@/components/sections/WorkspaceSection";

export function PortfolioApp() {
  const [contactSubject, setContactSubject] = useState<string>("");

  const scrollToContactWithSubject = (subjectText: string) => {
    setContactSubject(subjectText);
    const el = document.getElementById("contact");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <CinematicLoader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <main className="flex-1">
        <HeroSection
          onHireMeClick={() =>
            scrollToContactWithSubject(
              "Internship / Software & AI/ML Hiring Opportunity"
            )
          }
        />
        <WorkspaceSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection
          onRequestProjectInfo={(title) =>
            scrollToContactWithSubject(`Project Walkthrough Request: ${title}`)
          }
        />
        <ExperienceSection />
        <ResumeSection />
        <ContactSection
          subject={contactSubject}
          onSubjectChange={setContactSubject}
        />
      </main>

      <Footer />
    </>
  );
}
