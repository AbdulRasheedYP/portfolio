import React from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import { useTheme } from "../../context/ThemeContext";
import { getSectionBgProps } from "../../constants/fallbackData";

const ACCENT_DOTS = ["var(--sq-1)", "var(--sq-2)", "var(--sq-3)", "var(--sq-4)"];

export const SkillsSection = () => {
  const { skills, settings } = usePortfolio();
  const { theme } = useTheme();
  const sectionBg = getSectionBgProps(settings.bgSkills);

  const resolveIconColor = (color) => {
    if (!color) return "var(--sq-4)";
    const lower = color.trim().toLowerCase();
    if (theme === "light" && (lower === "#ffffff" || lower === "#fff")) {
      return "#111827";
    }
    return color;
  };

  const formatIconClass = (icon) => {
    if (!icon) return "fas fa-code";
    if (icon.startsWith("fa")) return icon;
    const map = {
      Python: "fab fa-python",
      Django: "fas fa-server",
      "Django REST Framework": "fas fa-network-wired",
      PostgreSQL: "fas fa-database",
      "PostgreSQL & SQL": "fas fa-database",
      Database: "fas fa-database",
      JavaScript: "fab fa-js",
      React: "fab fa-react",
      "React.js": "fab fa-react",
      HTML: "fab fa-html5",
      "HTML5 & CSS3": "fab fa-html5",
      CSS: "fab fa-css3-alt",
      Git: "fab fa-git-alt",
      "Git & GitHub": "fab fa-github",
      Tailwind: "fas fa-palette",
      "Tailwind CSS": "fas fa-palette",
      "REST APIs": "fas fa-network-wired",
      "LLM & AI Integration": "fas fa-brain",
      "Agentic AI & Function Calling": "fas fa-robot",
      "AWS EC2 & Linux": "fas fa-cloud",
      "Gunicorn & Nginx": "fas fa-server",
      "Pytest & Postman": "fas fa-vial",
      Server: "fas fa-server",
      Code: "fas fa-code",
      Code2: "fas fa-code",
      Globe: "fas fa-globe",
      Cpu: "fas fa-microchip",
      Sparkles: "fas fa-sparkles",
      Brain: "fas fa-brain",
      Robot: "fas fa-robot",
      CheckCircle: "fas fa-check-circle",
      CheckCircle2: "fas fa-check-circle",
      Layout: "fas fa-columns",
      Terminal: "fas fa-terminal",
      Atom: "fab fa-react",
      FileCode2: "fab fa-js",
      Palette: "fas fa-palette",
      GitBranch: "fab fa-git-alt",
      Network: "fas fa-network-wired"
    };
    return map[icon] || "fas fa-code";
  };

  return (
    <section id="skills" className={sectionBg.className} style={sectionBg.style}>
      <div className="card-topbar">
        <div className="card-topbar-left">
          <span className="sq-badge" aria-hidden="true" />
          <span className="card-title-label">Tech Stack</span>
          <span className="card-cmd">Tools &amp; engineering skills</span>
        </div>
        <span className="card-meta-pill">{skills.length} tools</span>
      </div>

      <div className="skills-grid">
        {skills.map((skill, idx) => (
          <div key={skill.id || idx} className="skill-tile">
            <span
              className="skill-corner-dot"
              style={{ background: ACCENT_DOTS[idx % ACCENT_DOTS.length] }}
              aria-hidden="true"
            />
            <i
              className={formatIconClass(skill.icon)}
              style={{ color: resolveIconColor(skill.color) }}
            ></i>
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
