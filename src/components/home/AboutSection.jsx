import React from "react";
import { usePortfolio } from "../../context/PortfolioContext";

export const AboutSection = () => {
  const { settings } = usePortfolio();

  const stats = [
    { label: "Education", value: "B.Com Graduate", icon: "fas fa-graduation-cap", bar: "var(--sq-2)" },
    { label: "Core Focus", value: "Python & Backend", icon: "fas fa-code", bar: "var(--sq-3)" },
    { label: "Specialization", value: "AI & API Systems", icon: "fas fa-brain", bar: "var(--sq-4)" },
    { label: "Location", value: settings.location || "Kerala, India", icon: "fas fa-map-marker-alt", bar: "var(--sq-3)" }
  ];

  return (
    <section id="about" className="section-card">
      <div className="card-topbar">
        <div className="card-topbar-left">
          <span className="sq-trio" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </span>
          <span className="card-title-label">About</span>
          <span className="card-cmd">$ cat README.md</span>
        </div>
        <span className="card-meta-pill">Get to know me</span>
      </div>

      <div className="about-grid">
        <div id="dyn-about-container">
          <div className="about-profile-row">
            <div className="about-avatar-box">
              <img
                src={settings.profileImg || "/img/profile-pic.png"}
                alt="Abdul Rasheed"
                id="dyn-profile-img-2"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/img/profile-pic.png";
                }}
              />
            </div>
            <div className="about-heading-meta">
              <h3>{settings.name || "Abdul Rasheed YP"}</h3>
              <span>Python Backend Developer</span>
            </div>
          </div>

          <div id="dyn-about" className="about-bio">
            {settings.about ||
              `Python Backend Developer with hands-on project experience building API-driven applications using Python, Django, Django REST Framework, and PostgreSQL.

Alongside backend development, I focus on LLM-powered application engineering, including LLM API integration, function calling, and multi-step agent workflows that connect language models with application logic and tools.

My technical foundation also includes secure authentication, relational data design, frontend integration, and production deployment using AWS EC2, Gunicorn, and Nginx.`}
          </div>

          <div className="about-buttons">
            <a href="#projects" className="btn btn-filled">
              <span>View Projects</span>
              <span>-&gt;</span>
            </a>
            <a
              href={settings.resumeUrl || "/img/AbdulRasheedCV_new.pdf"}
              className="btn btn-outline"
              target="_blank"
              rel="noopener noreferrer"
              download
              id="dyn-resume-btn"
            >
              <span>Download CV</span>
              <i className="fas fa-download"></i>
            </a>
          </div>
        </div>

        <div className="about-stats-stack">
          {stats.map((st) => (
            <div key={st.label} className="stat-block">
              <div className="stat-block-left">
                <span className="stat-bar" style={{ background: st.bar }} aria-hidden="true" />
                <div>
                  <span className="stat-label">{st.label}</span>
                  <span className="stat-val">{st.value}</span>
                </div>
              </div>
              <div className="stat-icon-sq">
                <i className={st.icon}></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
