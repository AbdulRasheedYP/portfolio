import React from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import { useTypewriter } from "../../hooks/useTypewriter";
import { getSectionBgProps } from "../../constants/fallbackData";
import { PixelNameBanner } from "../common/PixelNameBanner";
import { DynamicIcon } from "../common/DynamicIcon";

export const HeroSection = () => {
  const { settings, socials } = usePortfolio();

  const rolesList = settings.roles
    ? settings.roles.split(",").map((r) => r.trim()).filter(Boolean)
    : ["Python Backend Developer", "Backend Engineer", "AI Systems Integration", "Django & DRF Specialist"];

  const typedRole = useTypewriter(rolesList, 85, 45, 1700);
  const sectionBg = getSectionBgProps(settings.bgHero);

  return (
    <section id="home" className={sectionBg.className} style={sectionBg.style}>
      <PixelNameBanner text={settings.name || "ABDUL RASHEED"} />

      <div className="hero-divider" />

      <div className="hero-handle-row">
        <span className="sq-badge" aria-hidden="true" />
        <span id="dyn-subtitle">@AbdulRasheedYP</span>
        <span>·</span>
        <span>{settings.location || "Kerala, India"}</span>
      </div>

      <h1 id="dyn-name" className="sr-only">
        {settings.name || "Abdul Rasheed YP"}
      </h1>

      <h2 className="hero-role-heading">
        <span id="typed-text">{typedRole || "Python Backend Developer"}</span>
        <span className="cursor-sq" aria-hidden="true" />
        <span id="dyn-roles" style={{ display: "none" }}>
          {settings.roles || "Python Backend Developer"}
        </span>
      </h2>

      <p id="dyn-hero-desc" className="hero-desc">
        {settings.heroDesc ||
          "Python Backend Developer specializing in API-driven applications, relational database architecture, and LLM-powered multi-step agent workflows. Experienced in Django, DRF, PostgreSQL, and AWS EC2 deployment."}
      </p>

      <div className="hero-actions-row">
        <div className="hero-btns">
          <a href="#projects" className="btn btn-filled">
            <span>View My Work</span>
            <span>-&gt;</span>
          </a>
          <a href="#contact" className="btn btn-outline">
            <span>Contact Me</span>
          </a>
        </div>

        <div className="social-links" id="hero-social-links">
          {socials.map((s, idx) => (
            <a
              key={s.id || idx}
              href={s.url || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              title={s.name}
            >
              <DynamicIcon name={s.icon || "fas fa-link"} className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
