import React, { useEffect, useRef } from "react";

export const ScrollProgress = () => {
  const barRef = useRef(null);

  useEffect(() => {
    let current = 0;
    let rafId = null;

    const getTarget = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return 0;
      return Math.min(1, Math.max(0, window.scrollY / scrollHeight));
    };

    const tick = () => {
      const target = getTarget();
      const diff = target - current;

      if (Math.abs(diff) < 0.0004) {
        current = target;
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${current})`;
        }
        rafId = null;
        return;
      }

      current += diff * 0.24;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${current})`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    current = getTarget();
    if (barRef.current) {
      barRef.current.style.transform = `scaleX(${current})`;
    }

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick, { passive: true });

    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return <div id="scroll-progress" ref={barRef} aria-hidden="true"></div>;
};
