"use client";

import { useRef } from "react";
import type { PointerEvent, ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

type Tilt3DProps = {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees (each axis). */
  max?: number;
  /** Slight lift while tilting. */
  scale?: number;
  glare?: boolean;
};

/**
 * Pointer-driven 3D tilt used across the portfolio.
 * Falls back to a static element when motion is reduced or the device
 * has no precise hover pointer (touch screens).
 */
export function Tilt3D({
  children,
  className = "",
  max = 8,
  scale = 1.01,
  glare = true,
}: Tilt3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const element = ref.current;
    if (!element) return;

    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    element.style.transform = `rotateX(${((0.5 - y) * max * 2).toFixed(
      2,
    )}deg) rotateY(${((x - 0.5) * max * 2).toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`;
    element.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    element.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    element.dataset.tilting = "true";
  };

  const handlePointerLeave = () => {
    const element = ref.current;
    if (!element) return;

    element.style.transform = "";
    element.dataset.tilting = "false";
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className={`tilt-stage ${className}`}
    >
      {children}
      {glare ? <span aria-hidden="true" className="tilt-glare" /> : null}
    </div>
  );
}
