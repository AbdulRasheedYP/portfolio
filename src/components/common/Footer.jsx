import React from "react";
import { usePortfolio } from "../../context/PortfolioContext";
import { THEMES } from "../../constants/theme";
import { useTheme } from "../../context/ThemeContext";
import { DynamicIcon } from "./DynamicIcon";

export const Footer = () => {
  const { socials } = usePortfolio();
  const { theme } = useTheme();
  const currentYear = new Date().getFullYear();
  const [, s1, s2, s3, s4] = (THEMES[theme] || THEMES.light).squares;
  const barColors = [
    s1, s1, s1, s1, s1, s1,
    s2, s2, s2, s2, s2, s2,
    s3, s3, s3, s3, s3, s3,
    s4, s4, s4, s4, s4, s4
  ];

  return (
    <footer className="public-footer-wrap">
      <div className="container">
        <div className="footer-card">
          <div className="footer-push-top">
            <div className="footer-push-cmd">
              <span className="sq-badge" aria-hidden="true" />
              <span>$ git push origin main</span>
            </div>
            <div className="footer-push-done">
              <span
                className="sq-badge"
                style={{ width: "9px", height: "9px", background: "var(--sq-4)" }}
                aria-hidden="true"
              />
              <span>Everything up-to-date</span>
            </div>
          </div>

          <div className="footer-sq-bar" aria-hidden="true">
            {barColors.map((color, idx) => (
              <span
                key={idx}
                style={{
                  background: color,
                  animationDelay: `${(idx * 0.08).toFixed(2)}s`
                }}
              />
            ))}
          </div>

          <div className="footer-bottom-row">
            <p>&copy; {currentYear} Abdul Rasheed YP. All rights reserved.</p>
            <div className="footer-socials" id="footer-social-links">
              {socials.map((s, idx) => (
                <a
                  key={s.id || idx}
                  href={s.url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.name}
                >
                  <DynamicIcon name={s.icon || "fas fa-link"} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
