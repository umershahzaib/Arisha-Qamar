"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BookMarked,
  BookOpen,
  GraduationCap,
  MapPin,
  NotebookPen,
  School,
  type LucideIcon,
} from "lucide-react";
import { education, type EducationIcon } from "@/data/site";
import { Reveal } from "@/components/portfolio/Reveal";
import { SectionHeading } from "@/components/portfolio/SectionHeading";

const icons: Record<EducationIcon, LucideIcon> = {
  graduation: GraduationCap,
  book: BookOpen,
  school: School,
  notebook: NotebookPen,
  quran: BookMarked,
};

export function Education() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = timelineRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.fromTo(
        ".edu-line-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            end: "bottom 68%",
            scrub: 0.6,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".edu-item").forEach((entry) => {
        gsap.from(entry, {
          opacity: 0,
          y: 34,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: entry,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".edu-dot").forEach((dot) => {
        gsap.from(dot, {
          scale: 0,
          duration: 0.55,
          ease: "back.out(2.2)",
          scrollTrigger: {
            trigger: dot,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section
      id="education"
      className="section-pad relative overflow-hidden bg-[#f8eef1]"
    >
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-10 h-80 w-80 rounded-full bg-blush/25 blur-3xl"
      />

      <div className="container-lux relative">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="02 — Academic path"
              title="Education"
              accent="& foundations"
            />
          </Reveal>
          <Reveal delay={0.1} className="max-w-xs md:pb-2 md:text-right">
            <p className="text-sm leading-relaxed text-charcoal/60">
              A foundation shaped by software engineering, education, and a
              lifelong connection to learning.
            </p>
          </Reveal>
        </div>

        <div ref={timelineRef} className="relative mx-auto mt-16 max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[15px] top-2 w-px bg-plum/10 sm:left-[19px]"
          >
            <div className="edu-line-fill h-full w-full origin-top bg-gradient-to-b from-blush via-plum/45 to-blush" />
          </div>

          <ol className="space-y-5 sm:space-y-6">
            {education.map((entry, index) => {
              const Icon = icons[entry.icon];

              return (
                <li
                  key={entry.title}
                  className="edu-item relative pl-14 sm:pl-20"
                >
                  <span
                    aria-hidden="true"
                    className="edu-dot absolute left-0 top-7 grid h-8 w-8 place-items-center rounded-full border border-plum/15 bg-cream text-plum shadow-[0_8px_24px_-14px_rgba(84,43,74,0.6)] sm:h-10 sm:w-10"
                  >
                    <span className="h-2 w-2 rounded-full bg-blush" />
                  </span>

                  <article className="group relative overflow-hidden rounded-[1.6rem] border border-plum/10 bg-cream/80 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-0.5 hover:border-plum/20 hover:bg-cream hover:shadow-[0_24px_60px_-40px_rgba(84,43,74,0.6)] sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-5">
                      <div className="flex min-w-0 items-start gap-4">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-plum/10 bg-lavender/30 text-plum/80 transition-colors duration-500 group-hover:bg-blush/35">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[8px] font-semibold uppercase tracking-[0.24em] text-plum/50">
                            {entry.level}
                          </p>
                          <h3 className="mt-1.5 font-serif text-[1.35rem] leading-tight text-plum sm:text-[1.55rem]">
                            {entry.title}
                          </h3>
                          <p className="mt-2 flex items-center gap-1.5 text-xs text-charcoal/55">
                            <MapPin
                              className="h-3.5 w-3.5 shrink-0 text-plum/45"
                              aria-hidden="true"
                            />
                            {entry.institution}
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="font-serif text-4xl italic leading-none text-plum/10 sm:text-5xl"
                      >
                        0{index + 1}
                      </span>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
