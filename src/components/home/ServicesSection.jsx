import React from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import { getSectionBgProps } from "../../constants/fallbackData";
import { DynamicIcon } from "../common/DynamicIcon";

export const ServicesSection = () => {
  const { services, settings } = usePortfolio();
  const sectionBg = getSectionBgProps(settings.bgServices);

  const displayServices = (Array.isArray(services) ? [...services] : []).sort((a, b) => {
    const oa = a.order !== undefined && a.order !== null ? Number(a.order) : 999;
    const ob = b.order !== undefined && b.order !== null ? Number(b.order) : 999;
    return oa - ob;
  });

  return (
    <section id="services" className={sectionBg.className} style={sectionBg.style}>
      <div className="card-topbar">
        <div className="card-topbar-left">
          <span className="sq-badge" aria-hidden="true" />
          <span className="card-title-label">Services</span>
          <span className="card-cmd">What I build &amp; deploy</span>
        </div>
        <span className="card-meta-pill">{displayServices.length} areas</span>
      </div>

      <div className="services-grid">
        {displayServices.map((service, idx) => (
          <div key={service.id || idx} className="service-card">
            <div className="service-card-head">
              <div className="service-icon">
                <DynamicIcon name={service.icon || "fas fa-code"} className="w-5 h-5" />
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
