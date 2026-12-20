"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import styles from "./theme-toggle.module.css";

type Theme = "light" | "dark";
type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [ready, setReady] = useState(false);
  const [squash, setSquash] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("portfolio-theme");
    const initial: Theme = stored === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = initial;
    setTheme(initial);
    setReady(true);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const applyTheme = () => {
      window.localStorage.setItem("portfolio-theme", next);
      document.documentElement.dataset.theme = next;
      flushSync(() => setTheme(next));
    };
    const root = document.documentElement;
    const bounds = document.querySelector(".portfolio-theme-toggle")?.getBoundingClientRect();
    root.style.setProperty("--theme-origin-x", `${bounds ? bounds.left + bounds.width / 2 : window.innerWidth / 2}px`);
    root.style.setProperty("--theme-origin-y", `${bounds ? bounds.top + bounds.height / 2 : window.innerHeight / 2}px`);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const transitionDocument = document as ViewTransitionDocument;
    if (!reducedMotion && transitionDocument.startViewTransition) {
      transitionDocument.startViewTransition(applyTheme);
    } else {
      if (!reducedMotion) {
        root.classList.add("theme-fallback-transition");
        window.setTimeout(() => root.classList.remove("theme-fallback-transition"), 760);
      }
      applyTheme();
    }
    setSquash(true);
  };

  return (
    <button
      className="portfolio-theme-toggle"
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      aria-pressed={theme === "dark"}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      data-ready={ready ? "true" : "false"}
      data-animating={squash ? "true" : "false"}
      onAnimationEnd={() => setSquash(false)}
    >
      <span className={styles.motion} aria-hidden="true">
        {theme === "dark" ? <Sun size={15} strokeWidth={1.7} /> : <Moon size={15} strokeWidth={1.7} />}
      </span>
      <span>{theme === "dark" ? "LIGHT MODE" : "DARK MODE"}</span>
    </button>
  );
}
