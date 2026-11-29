import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}
    >
      <p
        className={`eyebrow ${isDark ? "text-blush" : "text-plum/70"} ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="eyebrow-line" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={`mt-5 text-[clamp(2.35rem,5.4vw,4.25rem)] leading-[0.98] tracking-[-0.025em] ${
          isDark ? "text-cream" : "text-plum"
        }`}
      >
        {title}
        {accent ? (
          <>
            {" "}
            <em
              className={`font-light italic ${
                isDark ? "text-blush/85" : "text-plum-soft"
              }`}
            >
              {accent}
            </em>
          </>
        ) : null}
      </h2>
      {description ? (
        <p
          className={`mt-6 text-sm leading-relaxed sm:text-[0.95rem] ${
            isDark ? "text-cream/65" : "text-charcoal/65"
          } ${centered ? "mx-auto max-w-2xl" : "max-w-xl"}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
