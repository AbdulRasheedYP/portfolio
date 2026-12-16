import React from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import {
  formatBgUrl,
  FALLBACK_JOURNEY,
  DEFAULT_BROTOTYPE_SPRINTS
} from "../../constants/fallbackData";

function shortHash(input) {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i += 1) {
    const c = input.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= c + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return ((h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0")).slice(0, 7);
}

export const JourneySection = () => {
  const { settings = {}, journey = [] } = usePortfolio();

  const isDbInitialized = Array.isArray(journey) && journey.length > 0;
  const displayList = isDbInitialized
    ? journey
    : [...FALLBACK_JOURNEY, ...DEFAULT_BROTOTYPE_SPRINTS];

  const academic = displayList.find((item) => item.type === "academic") || FALLBACK_JOURNEY[0];
  const brototype = displayList.find((item) => item.type === "tech" && item.id !== "j-bcom") || FALLBACK_JOURNEY[1];

  const sprintDocs = displayList.filter((item) => item.type === "sprint");
  const sprints = sprintDocs.length > 0
    ? [...sprintDocs].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
    : Array.isArray(brototype.sprints) && brototype.sprints.length > 0
    ? brototype.sprints
    : !isDbInitialized
    ? DEFAULT_BROTOTYPE_SPRINTS
    : [];

  return (
    <section id="journey" className="section-card">
      <div className="card-topbar">
        <div className="card-topbar-left">
          <span className="sq-trio" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </span>
          <span className="card-title-label">Journey</span>
          <span className="card-cmd">$ git log --graph --oneline</span>
        </div>
        <span className="card-meta-pill">Career Evolution</span>
      </div>

      <div className="git-log-list">
        {/* Academic Foundation (2022 - 2025) */}
        <article className="git-commit">
          <span className="git-node" aria-hidden="true" />
          <div className="git-commit-head">
            <div className="git-commit-meta">
              <span className="git-hash">{shortHash(academic.title || "academic")}</span>
              {academic.badge && <span className="git-ref-pill">{academic.badge}</span>}
            </div>
            <span className="git-period">{academic.period}</span>
          </div>

          <h3>{academic.title}</h3>
          {academic.subtitle && <p className="git-sub">{academic.subtitle}</p>}
          {academic.description && <p className="git-desc">{academic.description}</p>}

          {Array.isArray(academic.skills) && academic.skills.length > 0 && (
            <div className="tag-row">
              {academic.skills.map((skill, sIdx) => (
                <span key={sIdx} className="sq-tag">
                  {skill}
                </span>
              ))}
            </div>
          )}
        </article>

        {/* Active Tech Milestone (2025 - Present) */}
        <article className="git-commit git-commit-active">
          <span className="git-node" aria-hidden="true" />
          <div className="git-commit-head">
            <div className="git-commit-meta">
              <span className="git-hash">{shortHash(brototype.title || "brototype")}</span>
              <span className="git-ref-pill">(HEAD -&gt; main)</span>
              <span className="card-meta-pill" style={{ color: "var(--sq-4)" }}>Active</span>
            </div>
            <span className="git-period">{brototype.period}</span>
          </div>

          <h3>{brototype.title}</h3>
          {brototype.subtitle && <p className="git-sub">{brototype.subtitle}</p>}
          {brototype.description && <p className="git-desc">{brototype.description}</p>}

          {sprints.length > 0 && (
            <div className="sprints-sublist">
              <div className="git-commit-head" style={{ marginBottom: "4px" }}>
                <span className="card-cmd">Curriculum &amp; Learning Track</span>
                <span className="card-meta-pill">{sprints.length} Sprints</span>
              </div>

              {sprints.map((sprint, idx) => (
                <div
                  key={sprint.id || idx}
                  className={`sprint-row ${sprint.current ? "sprint-row-active" : ""}`}
                >
                  <div className="sprint-index">{idx + 1}</div>
                  <div>
                    <div className="sprint-title-line">
                      <h4>{sprint.title}</h4>
                      <span className="git-period">
                        {sprint.period}
                        {sprint.current ? " · In Progress" : ""}
                      </span>
                    </div>
                    {sprint.description && <p className="sprint-desc">{sprint.description}</p>}
                    {Array.isArray(sprint.skills) && sprint.skills.length > 0 && (
                      <div className="tag-row">
                        {sprint.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className={`sq-tag ${sprint.current ? "sq-tag-active" : ""}`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>
      </div>

      {(settings.journeyBanner || "/img/sitting_working.jpeg") && (
        <div className="journey-banner-frame">
          <img
            src={formatBgUrl(settings.journeyBanner) || "/img/sitting_working.jpeg"}
            alt="Workspace & Coding Journey"
            loading="lazy"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/img/sitting_working.jpeg";
            }}
          />
        </div>
      )}
    </section>
  );
};
