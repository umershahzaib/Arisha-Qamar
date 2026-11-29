import { Camera } from "lucide-react";

type PortraitPlaceholderProps = {
  variant?: "hero" | "about";
  className?: string;
};

export function PortraitPlaceholder({
  variant = "hero",
  className = "",
}: PortraitPlaceholderProps) {
  const id = variant === "hero" ? "hero-portrait" : "about-portrait";
  const isHero = variant === "hero";

  return (
    <div
      className={`arch group relative isolate w-full overflow-hidden border border-plum/15 bg-lavender/40 ${
        isHero ? "aspect-[4/5]" : "aspect-[4/4.6]"
      } ${className}`}
    >
      <svg
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff8f5" />
            <stop offset="46%" stopColor="#f0dce2" />
            <stop offset="100%" stopColor="#e8a8b8" />
          </linearGradient>
          <linearGradient id={`${id}-figure`} x1="0" y1="0" x2="0.55" y2="1">
            <stop offset="0%" stopColor="#542b4a" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#542b4a" stopOpacity="0.12" />
          </linearGradient>
          <radialGradient id={`${id}-halo`} cx="50%" cy="36%" r="58%">
            <stop offset="0%" stopColor="#fff8f5" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#fff8f5" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}-veil`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="58%" stopColor="#fff8f5" stopOpacity="0" />
            <stop offset="100%" stopColor="#fff8f5" stopOpacity="0.72" />
          </linearGradient>
        </defs>

        <rect width="400" height="500" fill={`url(#${id}-bg)`} />

        {/* inner editorial arch */}
        <path
          d="M44 500V226C44 134 113 64 200 64s156 70 156 162v274Z"
          fill="#fff8f5"
          fillOpacity="0.26"
          stroke="#542b4a"
          strokeOpacity="0.14"
        />
        <path
          d="M62 500V230C62 146 123 84 200 84s138 62 138 146v270"
          fill="none"
          stroke="#fff8f5"
          strokeOpacity="0.5"
        />

        {/* soft editorial halo */}
        <circle cx="200" cy="202" r="126" fill={`url(#${id}-halo)`} />
        <circle
          cx="200"
          cy="202"
          r="126"
          fill="none"
          stroke="#542b4a"
          strokeOpacity="0.14"
        />
        <circle
          cx="200"
          cy="202"
          r="158"
          fill="none"
          stroke="#fff8f5"
          strokeOpacity="0.38"
        />

        {/* fine botanical stems */}
        <g
          fill="none"
          stroke="#542b4a"
          strokeOpacity="0.24"
          strokeWidth="1.1"
          strokeLinecap="round"
        >
          <path d="M52 468c24-70 23-133 4-202" />
          <path d="M56 378c-18-2-30-12-34-30 18-2 31 7 34 30Z" />
          <path d="M53 334c16-3 27-13 31-30-17-1-29 8-31 30Z" />
          <path d="M348 468c-24-70-23-133-4-202" />
          <path d="M344 378c18-2 30-12 34-30-18-2-31 7-34 30Z" />
          <path d="M347 334c-16-3-27-13-31-30 17-1 29 8 31 30Z" />
        </g>

        {/* abstract portrait silhouette */}
        <g>
          <circle cx="200" cy="82" r="29" fill={`url(#${id}-figure)`} />
          <path
            d="M145 178c0-45 25-76 55-76s55 31 55 76c0 21-5 39-14 54-7-35-21-53-41-53s-34 18-41 53c-9-15-14-33-14-54Z"
            fill="#542b4a"
            fillOpacity="0.2"
          />
          <ellipse cx="200" cy="172" rx="53" ry="66" fill={`url(#${id}-figure)`} />
          <path
            d="M178 230h44v36h-44z"
            fill="#542b4a"
            fillOpacity="0.16"
          />
          <path
            d="M68 500c9-112 62-168 132-168s123 56 132 168Z"
            fill={`url(#${id}-figure)`}
          />
          <path
            d="M68 500c9-112 62-168 132-168s123 56 132 168"
            fill="none"
            stroke="#542b4a"
            strokeOpacity="0.22"
          />
          <path
            d="M160 238c11 16 24 24 40 24s29-8 40-24"
            fill="none"
            stroke="#542b4a"
            strokeOpacity="0.2"
            strokeLinecap="round"
          />
          <path
            d="M166 345c10 16 21 24 34 24s24-8 34-24"
            fill="none"
            stroke="#fff8f5"
            strokeOpacity="0.4"
            strokeLinecap="round"
          />
        </g>

        {/* constellation marks */}
        <g fill="#542b4a" fillOpacity="0.45">
          <circle cx="84" cy="118" r="2.2" />
          <circle cx="318" cy="146" r="1.7" />
          <circle cx="300" cy="82" r="2.6" />
          <circle cx="112" cy="204" r="1.4" />
        </g>

        <rect width="400" height="500" fill={`url(#${id}-veil)`} />
      </svg>

      {/* large watermark monogram */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-4 z-10 font-serif text-[clamp(3rem,7vw,5.5rem)] italic leading-none text-plum/20"
      >
        AQ
      </span>

      <span className="absolute right-5 top-6 z-10 [writing-mode:vertical-rl] text-[8px] font-semibold uppercase tracking-[0.35em] text-plum/45">
        Portrait · 2026
      </span>

      <div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between gap-3 rounded-full border border-plum/15 bg-cream/85 px-4 py-2.5 shadow-[0_10px_30px_-18px_rgba(84,43,74,0.5)] backdrop-blur-md">
        <span className="flex min-w-0 items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.2em] text-plum/70 sm:text-[9px]">
          <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">Portrait placeholder</span>
        </span>
        <span className="font-serif text-lg italic leading-none text-plum">
          AQ
        </span>
      </div>

      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-plum/10 via-transparent to-cream/10" />
    </div>
  );
}
