import React from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import { FALLBACK_SERVICES } from "../../constants/fallbackData";

const LEGACY_GENERIC_TITLES = new Set([
  "business management systems",
  "portfolio & brand websites",
  "e-commerce platforms",
  "full-stack web development",
  "custom web apps & rest apis",
  "devops & server deployment"
]);

const PREFERRED_ORDER = ["srv-backend", "srv-ai", "srv-database", "srv-cloud"];

export const ServicesSection = () => {
  const { services } = usePortfolio();

  const filtered = (Array.isArray(services) ? services : [])
    .filter((s) => !LEGACY_GENERIC_TITLES.has(String(s.title || "").trim().toLowerCase()))
    .sort((a, b) => {
      const ia = PREFERRED_ORDER.indexOf(a.id);
      const ib = PREFERRED_ORDER.indexOf(b.id);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });

  const displayServices = (filtered.length >= 4 ? filtered : FALLBACK_SERVICES).slice(0, 4);

  const formatIcon = (icon) => {
    if (!icon) return "fas fa-code";
    if (icon.startsWith("fa")) return icon;
    const map = {
      Server: "fas fa-server",
      Globe: "fas fa-globe",
      Database: "fas fa-database",
      Cpu: "fas fa-microchip",
      Code: "fas fa-code",
      Code2: "fas fa-code",
      Layout: "fas fa-columns",
      Brain: "fas fa-brain",
      Sparkles: "fas fa-brain"
    };
    return map[icon] || "fas fa-code";
  };

  return (
    <section id="services" className="section-card">
      <div className="card-topbar">
        <div className="card-topbar-left">
          <span className="sq-badge" aria-hidden="true" />
          <span className="card-title-label">Services</span>
          <span className="card-cmd">What I build &amp; deploy</span>
        </div>
        <span className="card-meta-pill">{displayServices.length} areas</span>
      </div>

      <div className="services-grid">
        {displayServices.map((service) => (
          <div key={service.id} className="service-card">
            <div className="service-card-head">
              <div className="service-icon">
                <i className={formatIcon(service.icon)}></i>
              </div>
              <span className="sq-trio" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
              </span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
