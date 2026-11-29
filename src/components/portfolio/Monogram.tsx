type MonogramProps = {
  className?: string;
  framed?: boolean;
  tone?: "light" | "dark";
};

export function Monogram({
  className = "",
  framed = true,
  tone = "light",
}: MonogramProps) {
  const isDark = tone === "dark";

  return (
    <span
      aria-hidden="true"
      className={`relative inline-grid place-items-center overflow-hidden rounded-full ${
        framed
          ? isDark
            ? "border border-cream/20 bg-cream/10"
            : "border border-plum/15 bg-lavender/30"
          : ""
      } ${className}`}
    >
      <span
        className={`font-serif text-[0.95em] italic leading-none tracking-[-0.06em] ${
          isDark ? "text-cream" : "text-plum"
        }`}
      >
        AQ
      </span>
      {framed ? (
        <span
          className={`pointer-events-none absolute inset-[3px] rounded-full border ${
            isDark ? "border-cream/20" : "border-cream/60"
          }`}
        />
      ) : null}
    </span>
  );
}

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 0c.55 6.6 5.4 11.45 12 12-6.6.55-11.45 5.4-12 12-.55-6.6-5.4-11.45-12-12C6.6 11.45 11.45 6.6 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FlowerLine({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className={className}
    >
      <g opacity="0.9">
        <ellipse cx="80" cy="44" rx="15" ry="29" />
        <ellipse cx="80" cy="44" rx="15" ry="29" transform="rotate(60 80 80)" />
        <ellipse cx="80" cy="44" rx="15" ry="29" transform="rotate(120 80 80)" />
        <ellipse cx="80" cy="44" rx="15" ry="29" transform="rotate(180 80 80)" />
        <ellipse cx="80" cy="44" rx="15" ry="29" transform="rotate(240 80 80)" />
        <ellipse cx="80" cy="44" rx="15" ry="29" transform="rotate(300 80 80)" />
      </g>
      <circle cx="80" cy="80" r="11" />
      <circle cx="80" cy="80" r="4" />
      <path d="M80 96v54M80 124c-12 0-20-7-23-18 12-1 20 5 23 18ZM80 138c12 0 20-7 23-18-12-1-20 5-23 18Z" />
    </svg>
  );
}

export function ArchOutline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 520"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 500V210C20 106 100 20 200 20s180 86 180 190v290" />
      <path d="M38 500V212C38 116 110 38 200 38s162 78 162 174v288" opacity="0.45" />
    </svg>
  );
}
