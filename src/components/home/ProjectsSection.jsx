import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePortfolio } from "../../context/PortfolioContext";
import { formatBgUrl, getSectionBgProps } from "../../constants/fallbackData";

export const ProjectsSection = () => {
  const { projects, settings } = usePortfolio();
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();
  const sectionBg = getSectionBgProps(settings.bgProjects);

  const filteredProjects = projects.filter((p) => {
    if (filter === "all") return true;
    const cat = (p.category || "").toLowerCase();
    if (filter === "web") return cat.includes("web") || cat.includes("full");
    if (filter === "python") return cat.includes("python") || cat.includes("django");
    if (filter === "frontend") return cat.includes("front") || cat.includes("react");
    return cat === filter;
  });

  return (
    <section id="projects" className={sectionBg.className} style={sectionBg.style}>
      <div className="card-topbar">
        <div className="card-topbar-left">
          <span className="sq-trio" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </span>
          <span className="card-title-label">Featured Projects</span>
          <span className="card-cmd">{filteredProjects.length} repositories</span>
        </div>

        <div className="project-filter">
          <button
            className={`filter-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All Projects
          </button>
          <button
            className={`filter-btn ${filter === "web" ? "active" : ""}`}
            onClick={() => setFilter("web")}
          >
            Web Apps
          </button>
          <button
            className={`filter-btn ${filter === "python" ? "active" : ""}`}
            onClick={() => setFilter("python")}
          >
            Python
          </button>
          <button
            className={`filter-btn ${filter === "frontend" ? "active" : ""}`}
            onClick={() => setFilter("frontend")}
          >
            Frontend
          </button>
        </div>
      </div>

      <div className="projects-cards-grid">
        {filteredProjects.map((p) => {
          const tags = Array.isArray(p.techStack)
            ? p.techStack.slice(0, 3)
            : typeof p.techStack === "string"
            ? p.techStack.split(",").map((t) => t.trim()).filter(Boolean).slice(0, 3)
            : [];

          return (
            <article
              key={p.id}
              className="project-card"
              onClick={() => navigate(`/projects/${p.id}`)}
            >
              <div className="project-card-top">
                <div className="project-title-group">
                  <div className="repo-icon-sq" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <h3>{p.title}</h3>
                </div>
                <span className="project-arrow">-&gt;</span>
              </div>

              <div className="project-thumb">
                <img
                  src={formatBgUrl(p.image) || "/img/project1.png"}
                  alt={p.title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80";
                  }}
                />
              </div>

              <div className="project-card-body">
                <p>{p.description}</p>

                <div className="project-card-foot">
                  <span className="lang-dot-label">
                    <span className="lang-dot-sq" aria-hidden="true" />
                    <span>{p.category ? p.category.toUpperCase() : "PROJECT"}</span>
                  </span>

                  {tags.length > 0 && (
                    <div className="tag-row">
                      {tags.map((tag, idx) => (
                        <span key={idx} className="sq-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
