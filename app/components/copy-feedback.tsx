"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./copy-feedback.module.css";

type CopyFeedbackProps = {
  active: boolean;
  message?: string;
};

const particles = [
  { x: "-28px", y: "-24px", delay: "0ms", color: "var(--feedback-accent)" },
  { x: "0px", y: "-32px", delay: "35ms", color: "var(--feedback-warm)" },
  { x: "28px", y: "-20px", delay: "65ms", color: "var(--feedback-accent)" },
  { x: "-20px", y: "15px", delay: "25ms", color: "var(--feedback-warm)" },
  { x: "21px", y: "17px", delay: "55ms", color: "var(--feedback-accent)" },
];

export default function CopyFeedback({
  active,
  message = "Email copied to clipboard",
}: CopyFeedbackProps) {
  const [rendered, setRendered] = useState(active);
  const [origin, setOrigin] = useState({ x: "calc(100% - 2rem)", y: "calc(100% - 2rem)" });
  const wasActive = useRef(false);

  useEffect(() => {
    let timeout: number | undefined;
    if (active) {
      const button = document.querySelector(".copy-email");
      if (button) {
        const bounds = button.getBoundingClientRect();
        setOrigin({ x: `${bounds.left + bounds.width / 2}px`, y: `${bounds.top + bounds.height / 2}px` });
      }
      setRendered(true);
    } else if (wasActive.current) {
      timeout = window.setTimeout(() => setRendered(false), 220);
    }
    wasActive.current = active;
    return () => {
      if (timeout !== undefined) window.clearTimeout(timeout);
    };
  }, [active]);

  if (!rendered) return null;

  return (
    <div
      className={styles.toast}
      data-active={active ? "true" : "false"}
      style={{ "--origin-x": origin.x, "--origin-y": origin.y } as CSSProperties}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className={styles.icon} aria-hidden="true">
        <Check size={15} strokeWidth={2.2} />
      </span>
      <span className={styles.message}>{message}</span>
      <span className={styles.burst} aria-hidden="true">
        {particles.map((particle, index) => (
          <i
            key={index}
            style={{
              "--particle-x": particle.x,
              "--particle-y": particle.y,
              "--particle-delay": particle.delay,
              "--particle-color": particle.color,
            } as CSSProperties}
          />
        ))}
      </span>
    </div>
  );
}
