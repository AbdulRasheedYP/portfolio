import { useEffect } from "react";

const SECTION_SELECTOR = ".section-card:not(#home)";
const TEXT_SELECTOR = [
  ".section-card:not(#home) > .card-topbar",
  ".about-profile-row",
  ".about-bio",
  ".about-buttons",
  ".git-commit",
  ".filter-pills",
  ".journey-banner-frame",
  ".contact-form"
].join(", ");
const CARD_SELECTOR = [
  ".stat-block",
  ".sprint-row",
  ".skill-tile",
  ".service-card",
  ".project-card",
  ".gal-item",
  ".contact-item"
].join(", ");

const COMBINED_SELECTOR = `${SECTION_SELECTOR}, ${TEXT_SELECTOR}, ${CARD_SELECTOR}`;

/**
 * Observes sections, headings/text, and cards under `.public-main` (including
 * dynamically loaded Firestore items) to trigger smooth entrance animations on scroll.
 */
export const useScrollReveal = () => {
  useEffect(() => {
    const root = document.querySelector(".public-main");
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") return;

    const observed = new WeakSet();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.95) {
            entry.target.classList.add("sr-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -36px 0px"
      }
    );

    const registerElements = () => {
      const nodes = root.querySelectorAll(COMBINED_SELECTOR);
      const vh = window.innerHeight || 900;

      nodes.forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);

        if (el.matches(CARD_SELECTOR)) {
          el.classList.add("sr-reveal", "sr-reveal-card");
          const siblings = el.parentElement
            ? Array.from(el.parentElement.children).filter((child) =>
                child.matches(CARD_SELECTOR)
              )
            : [];
          const idx = Math.max(0, siblings.indexOf(el));
          el.style.setProperty("--sr-delay", `${Math.min(idx % 8, 7) * 50}ms`);
        } else if (el.matches(SECTION_SELECTOR)) {
          el.classList.add("sr-reveal", "sr-reveal-section");
        } else {
          el.classList.add("sr-reveal", "sr-reveal-text");
        }

        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.94) {
          requestAnimationFrame(() => el.classList.add("sr-visible"));
        } else {
          observer.observe(el);
        }
      });
    };

    registerElements();

    let mutRaf = null;
    const mutationObserver = new MutationObserver(() => {
      if (mutRaf !== null) return;
      mutRaf = requestAnimationFrame(() => {
        mutRaf = null;
        registerElements();
      });
    });

    mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      if (mutRaf !== null) cancelAnimationFrame(mutRaf);
    };
  }, []);
};
