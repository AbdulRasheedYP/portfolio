import React from "react";
import { Navbar } from "../components/common/Navbar";
import { ScrollProgress } from "../components/common/ScrollProgress";
import { ScrollToTop } from "../components/common/ScrollToTop";
import { Footer } from "../components/common/Footer";
import { HeroSection } from "../components/home/HeroSection";
import { AboutSection } from "../components/home/AboutSection";
import { JourneySection } from "../components/home/JourneySection";
import { SkillsSection } from "../components/home/SkillsSection";
import { ServicesSection } from "../components/home/ServicesSection";
import { ProjectsSection } from "../components/home/ProjectsSection";
import { GallerySection } from "../components/home/GallerySection";
import { ContactSection } from "../components/home/ContactSection";
import { useLenis } from "../hooks/useLenis";
import { useScrollReveal } from "../hooks/useScrollReveal";

export const HomePage = () => {
  useLenis();
  useScrollReveal();

  return (
    <>
      <ScrollProgress />
      <Navbar />

      <div className="container">
        <main className="public-main">
          <HeroSection />
          <AboutSection />
          <JourneySection />
          <SkillsSection />
          <ServicesSection />
          <ProjectsSection />
          <GallerySection />
          <ContactSection />
        </main>
      </div>

      <Footer />
      <ScrollToTop />
    </>
  );
};
