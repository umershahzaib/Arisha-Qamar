"use client";

import { useRef } from "react";
import {
  Braces,
  Code2,
  Coffee,
  Database,
  FileCode2,
  Hash,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { skills, type SkillIcon, type SkillItem } from "@/data/site";
import { Reveal } from "@/components/portfolio/Reveal";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { Sparkle } from "@/components/portfolio/Monogram";

const icons: Record<SkillIcon, LucideIcon> = {
  code: Code2,
  braces: Braces,
  coffee: Coffee,
  fileCode: FileCode2,
  hash: Hash,
  terminal: Terminal,
  database: Database,
};

function SkillCard({
  skill,
  index,
}: {
  skill: SkillItem;
  index: number;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const Icon = icons[skill.icon];

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--my", `${event.clientY - bounds.top}px`);
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className="group relative overflow-hidden rounded-[1.4rem] border border-cream/10 bg-cream/[0.055] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-blush/60 hover:bg-blush hover:shadow-[0_30px_70px_-45px_rgba(232,168,184,0.55)]"
    >
      <div className="skill-shine pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-cream/10 bg-cream/10 text-blush transition-colors duration-500 group-hover:border-plum/10 group-hover:bg-plum/10 group-hover:text-plum">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-[8px] font-semibold uppercase tracking-[0.24em] text-cream/30 transition-colors duration-500 group-hover:text-plum/40">
            0{index + 1}
          </span>
        </div>

        <div className="mt-8 flex items-end justify-between gap-3">
          <div>
            <p className="text-[8px] font-semibold uppercase tracking-[0.22em] text-cream/35 transition-colors duration-500 group-hover:text-plum/50">
              {skill.group}
            </p>
            <h3 className="mt-1 font-serif text-[1.7rem] leading-none text-cream transition-colors duration-500 group-hover:text-plum">
              {skill.name}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className="font-serif text-3xl italic leading-none text-cream/15 transition-colors duration-500 group-hover:text-plum/20"
          >
            {skill.short}
          </span>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-cream/50 transition-colors duration-500 group-hover:text-plum/65">
          {skill.note}
        </p>
      </div>
    </article>
  );
}

export function Skills() {
  const languages = skills.filter((skill) => skill.group === "Programming language");
  const database = skills.find((skill) => skill.group === "Database");

  return (
    <section
      id="skills"
      className="grain relative overflow-hidden bg-plum py-24 text-cream sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -right-40 -top-20 h-[34rem] w-[34rem] rounded-full bg-blush/12 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-lavender/10 blur-3xl" />
        <div className="dot-grid-light absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_70%)]" />
        <div className="grid-floor-light absolute -bottom-16 left-1/2 h-[22rem] w-[52rem] -translate-x-1/2 opacity-40" />
      </div>

      <div className="container-lux relative z-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="04 — Capabilities"
              title="Technical"
              accent="Skills"
              tone="dark"
            />
          </Reveal>
          <Reveal delay={0.1} className="max-w-xs md:pb-2 md:text-right">
            <p className="text-sm leading-relaxed text-cream/55">
              A practical toolkit for teaching and building. No percentages —
              just the tools I work with.
            </p>
          </Reveal>
        </div>

        <div className="mt-14">
          <div className="mb-4 flex items-center justify-between gap-4 border-b border-cream/10 pb-3">
            <h3 className="text-[9px] font-semibold uppercase tracking-[0.24em] text-blush">
              Programming languages
            </h3>
            <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-cream/30">
              06
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {languages.map((skill, index) => (
              <Reveal key={skill.name} delay={index * 0.05}>
                <SkillCard skill={skill} index={index} />
              </Reveal>
            ))}
          </div>
        </div>

        {database ? (
          <Reveal delay={0.08} className="mt-8">
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-cream/10 pb-3">
              <h3 className="text-[9px] font-semibold uppercase tracking-[0.24em] text-blush">
                Database
              </h3>
              <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-cream/30">
                01
              </span>
            </div>

            <article className="group relative overflow-hidden rounded-[1.4rem] border border-cream/10 bg-cream/[0.055] p-6 transition-all duration-500 hover:border-blush/50 hover:bg-cream/[0.08] sm:p-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 right-6 font-serif text-[7rem] italic leading-none text-cream/[0.045] sm:text-[9rem]"
              >
                SQL
              </span>

              <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-cream/10 bg-cream/10 text-blush transition-colors duration-500 group-hover:bg-blush/20">
                    <Database className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[8px] font-semibold uppercase tracking-[0.22em] text-cream/35">
                      Relational database
                    </p>
                    <h3 className="mt-1 font-serif text-[1.9rem] leading-none">
                      {database.name}
                    </h3>
                  </div>
                </div>

                <p className="max-w-sm text-xs leading-relaxed text-cream/55 sm:text-right">
                  {database.note}
                </p>

                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-cream/10 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-cream/45">
                  <Sparkle className="h-2.5 w-2.5 text-blush" />
                  Database
                </span>
              </div>
            </article>
          </Reveal>
        ) : null}

        <Reveal delay={0.1} className="mt-12 flex items-center justify-center gap-3 text-center">
          <span className="h-px w-10 bg-cream/15" aria-hidden="true" />
          <p className="text-[8px] font-semibold uppercase tracking-[0.28em] text-cream/35">
            Always learning · Always building
          </p>
          <span className="h-px w-10 bg-cream/15" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}
