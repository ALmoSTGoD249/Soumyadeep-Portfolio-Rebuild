"use client";

import {
  useEffect,
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ReactNode,
} from "react";
import styles from "./magnetic-button.module.css";

type SharedProps = {
  children: ReactNode;
  className?: string;
  /** Maximum attraction distance in pixels. */
  strength?: number;
  /** Maximum velocity tilt in degrees. */
  maxTilt?: number;
};

type AnchorProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; as?: "a" };
type NativeButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: never; as?: "button" };
export type MagneticButtonProps = AnchorProps | NativeButtonProps;

/**
 * A keyboard-native anchor/button with restrained pointer attraction and
 * velocity tilt. On touch and reduced-motion devices it remains static.
 */
export default function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    className,
    strength = 8,
    maxTilt = 5,
    ...elementProps
  } = props;
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const previous = useRef<{ x: number; y: number; time: number } | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    const reset = () => {
      element.style.setProperty("--mag-x", "0px");
      element.style.setProperty("--mag-y", "0px");
      element.style.setProperty("--tilt-x", "0deg");
      element.style.setProperty("--tilt-y", "0deg");
      element.style.setProperty("--glow-x", "50%");
      element.style.setProperty("--glow-y", "50%");
      element.dataset.active = "false";
      previous.current = null;
    };
    const onMove = (event: PointerEvent) => {
      if (motionQuery.matches || touchQuery.matches || event.pointerType === "touch") return;
      const bounds = element.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const nx = x / bounds.width - 0.5;
      const ny = y / bounds.height - 0.5;
      const now = performance.now();
      const last = previous.current;
      const dt = last ? Math.max(now - last.time, 1) : 16;
      const vx = last ? (event.clientX - last.x) / dt : 0;
      const vy = last ? (event.clientY - last.y) / dt : 0;
      previous.current = { x: event.clientX, y: event.clientY, time: now };

      const clamp = (value: number, limit: number) =>
        Math.max(-limit, Math.min(limit, value));
      const tiltX = clamp(-vy * 0.12, maxTilt);
      const tiltY = clamp(vx * 0.12, maxTilt);
      element.style.setProperty("--mag-x", `${clamp(nx * strength, strength)}px`);
      element.style.setProperty("--mag-y", `${clamp(ny * strength, strength)}px`);
      element.style.setProperty("--tilt-x", `${tiltX}deg`);
      element.style.setProperty("--tilt-y", `${tiltY}deg`);
      element.style.setProperty("--glow-x", `${x}px`);
      element.style.setProperty("--glow-y", `${y}px`);
      element.dataset.active = "true";
    };

    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerleave", reset);
    element.addEventListener("pointercancel", reset);
    element.addEventListener("blur", reset);
    motionQuery.addEventListener("change", reset);
    touchQuery.addEventListener("change", reset);
    reset();
    return () => {
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", reset);
      element.removeEventListener("pointercancel", reset);
      element.removeEventListener("blur", reset);
      motionQuery.removeEventListener("change", reset);
      touchQuery.removeEventListener("change", reset);
    };
  }, [maxTilt, strength]);

  const style = { "--mag-strength": `${strength}px` } as CSSProperties;
  const composedClassName = [styles.root, className].filter(Boolean).join(" ");
  const content = <span className={styles.content}>{children}</span>;

  if (props.as === "a" || "href" in props) {
    return (
      <a
        {...(elementProps as AnchorHTMLAttributes<HTMLAnchorElement>)}
        href={(props as AnchorProps).href}
        ref={ref}
        style={{ ...style, ...props.style }}
        className={composedClassName}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      {...(elementProps as ButtonHTMLAttributes<HTMLButtonElement>)}
      ref={ref}
      style={{ ...style, ...props.style }}
      className={composedClassName}
    >
      {content}
    </button>
  );
}
