"use client";

import { useEffect, useRef, useState } from "react";
import { WaterEngine } from "./water/WaterEngine";

type WaterSurfaceProps = {
  className?: string;
};

/**
 * Interactive, GPU-simulated water surface.
 *
 * The canvas is purely decorative and never captures pointer events, so the
 * portfolio stays fully usable while the water reacts to the visitor's cursor
 * anywhere across the surrounding section.
 */
export function WaterSurface({ className = "" }: WaterSurfaceProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const engine = WaterEngine.create(canvas, {
      reducedMotion: reduceMotion.matches,
    });

    if (!engine) {
      setSupported(false);
      return;
    }

    setSupported(true);
    engine.start();

    const onPointerMove = (event: PointerEvent) => {
      engine.moveTo(event.clientX, event.clientY);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.button === 0) engine.press(event.clientX, event.clientY);
    };
    const onPointerUp = () => engine.release();
    const onBlur = () => engine.leave();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    window.addEventListener("blur", onBlur);

    const resizeObserver = new ResizeObserver(() => engine.resize());
    resizeObserver.observe(wrapper);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) engine.setVisible(entry.isIntersecting);
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(wrapper);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      engine.stop();
      setSupported(false);
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("blur", onBlur);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      engine.dispose();
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="water-fallback" />
      <canvas
        ref={canvasRef}
        className={`relative block h-full w-full transition-opacity duration-1000 ${
          supported ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
