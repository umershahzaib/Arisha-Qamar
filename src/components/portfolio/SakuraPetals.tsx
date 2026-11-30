import type { CSSProperties } from "react";

const PETAL_COUNT = 22;

const petalColors = ["#e8a8b8", "#dd8fa6", "#d8c3d5", "#f0b7c5"];

/** Deterministic pseudo-random so the server and client render the same petals. */
function seeded(index: number, salt: number) {
  const value = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

/**
 * Slow, decorative sakura petals drifting across the page.
 * Pure CSS transforms — no JavaScript animation loop, and hidden entirely
 * for visitors who prefer reduced motion.
 */
export function SakuraPetals() {
  return (
    <div aria-hidden="true" className="sakura-layer">
      {Array.from({ length: PETAL_COUNT }).map((_, index) => {
        const size = 16 + seeded(index, 1) * 12;
        const left = seeded(index, 2) * 100;
        const delay = -seeded(index, 3) * 22;
        const duration = 15 + seeded(index, 4) * 12;
        const drift = 30 + seeded(index, 5) * 90;
        const flip = 3.6 + seeded(index, 6) * 3;
        const opacity = 0.45 + seeded(index, 7) * 0.3;
        const color = petalColors[index % petalColors.length];

        return (
          <span
            key={index}
            className="petal"
            style={
              {
                left: `${left.toFixed(2)}%`,
                width: `${size.toFixed(1)}px`,
                height: `${size.toFixed(1)}px`,
                opacity: opacity.toFixed(2),
                color,
                animationDelay: `${delay.toFixed(2)}s`,
                animationDuration: `${duration.toFixed(2)}s`,
                "--drift": `${drift.toFixed(0)}px`,
                "--flip": `${flip.toFixed(2)}s`,
              } as CSSProperties
            }
          >
            <svg viewBox="0 0 32 32" fill="none" className="h-full w-full">
              <path
                d="M16 1.8c7.2 4.8 11.4 10.6 11.4 16.4 0 5.9-4.6 10.4-8.2 12.2l-1.6.8-1.6-.8c-3.6-1.8-8.2-6.3-8.2-12.2C7.8 12.4 12 6.6 16 1.8Z"
                fill="currentColor"
              />
              <path
                d="M16 6.4c4.9 3.5 7.6 7.6 7.6 11.8 0 4.1-3.2 7.4-6.2 9l-1.4.7-1.4-.7c-3-1.6-6.2-4.9-6.2-9C8.4 14 11.1 9.9 16 6.4Z"
                fill="#fff8f5"
                fillOpacity="0.3"
              />
              <path
                d="M16 4.6v22"
                stroke="#fff8f5"
                strokeOpacity="0.35"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
