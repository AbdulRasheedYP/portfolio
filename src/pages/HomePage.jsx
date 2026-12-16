import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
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

export const HomePage = () => {
  useLenis();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const rawTarget = location.state?.scrollTo || (location.hash ? location.hash.replace(/^#/, "") : "");
    if (!rawTarget) return;

    const timer = window.setTimeout(() => {
      const targetEl = document.getElementById(rawTarget);
      if (targetEl) {
        if (window.__lenis) {
          window.__lenis.scrollTo(targetEl, {
            offset: -80,
            duration: 1.0,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
          });
        } else {
          targetEl.scrollIntoView({ behavior: "smooth" });
        }
      }
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      if (location.state?.scrollTo) {
        navigate(".", { replace: true, state: null });
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [location.hash, location.state, navigate]);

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
