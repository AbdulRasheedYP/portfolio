import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { useTheme } from "../../context/ThemeContext";

export const Navbar = () => {
  const [isMobileActive, setIsMobileActive] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const { theme, toggleTheme } = useTheme();

  const activeSection = useScrollSpy(
    ["home", "about", "journey", "skills", "services", "projects", "contact"],
    120
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    const nextState = !isMobileActive;
    setIsMobileActive(nextState);
    document.body.style.overflow = nextState ? "hidden" : "";
  };

  const handleLinkClick = (e, hash) => {
    if (isHomePage) {
      e.preventDefault();
      setIsMobileActive(false);
      document.body.style.overflow = "";
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      const target = document.querySelector(hash);
      if (target) {
        if (window.__lenis) {
          window.__lenis.scrollTo(target, {
            offset: -80,
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
          });
        } else {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    } else {
      setIsMobileActive(false);
      document.body.style.overflow = "";
    }
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "journey", label: "Journey" },
    { id: "skills", label: "Skills" },
    { id: "services", label: "Services" },
    { id: "projects", label: "Projects" }
  ];

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""} ${isMobileActive ? "menu-active" : ""}`}>
      <div className="container">
        <a href={isHomePage ? "#home" : "/#home"} onClick={(e) => handleLinkClick(e, "#home")} className="logo">
          <span className="sq-trio" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </span>
          <span className="logo-text">
            Abdul <strong>Rasheed</strong>
          </span>
        </a>

        <div
          className={`menu-toggle ${isMobileActive ? "active" : ""}`}
          id="mobile-menu"
          onClick={toggleMobileMenu}
        >
          <span
            className="bar"
            style={{
              transform: isMobileActive ? "rotate(-45deg) translate(-5px, 6px)" : ""
            }}
          ></span>
          <span
            className="bar"
            style={{
              opacity: isMobileActive ? "0" : ""
            }}
          ></span>
          <span
            className="bar"
            style={{
              transform: isMobileActive ? "rotate(45deg) translate(-5px, -6px)" : ""
            }}
          ></span>
        </div>

        <ul className={`nav-menu ${isMobileActive ? "active" : ""}`}>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={isHomePage ? `#${item.id}` : `/#${item.id}`}
                onClick={(e) => handleLinkClick(e, `#${item.id}`)}
                className={`nav-link ${isHomePage && activeSection === item.id ? "active" : ""}`}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label={`Switch to ${theme === "light" ? "Obsidian Frost dark" : "Minimal White light"} mode`}
              title={`Switch to ${theme === "light" ? "Dark (Obsidian Frost)" : "Light (Minimal White)"}`}
            >
              {theme === "light" ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              <span>{theme === "light" ? "Dark" : "Light"}</span>
            </button>
          </li>
          <li>
            <a
              href={isHomePage ? "#contact" : "/#contact"}
              onClick={(e) => handleLinkClick(e, "#contact")}
              className="nav-link btn-primary"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};
