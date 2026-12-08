"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Sparkles, Waves } from "lucide-react";
import { Tilt3D } from "@/components/portfolio/Tilt3D";
import { WaterSurface } from "@/components/portfolio/WaterSurface";
import { FlowerLine, Sparkle } from "@/components/portfolio/Monogram";
import { education, experience, siteConfig, skills } from "@/data/site";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const highlights = [
  {
    value: String(education.length).padStart(2, "0"),
    label: "Qualifications",
  },
  { value: String(skills.length).padStart(2, "0"), label: "Technical tools" },
  { value: String(experience.length).padStart(2, "0"), label: "Teaching roles" },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40"
    >
      {/* ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <WaterSurface />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_78%_8%,rgba(232,168,184,0.3)_0%,rgba(255,248,245,0)_52%),radial-gradient(90%_80%_at_8%_30%,rgba(216,195,213,0.34)_0%,rgba(255,248,245,0)_58%)]" />
        <div className="absolute inset-y-0 left-0 w-3/5 bg-[radial-gradient(85%_75%_at_22%_46%,rgba(255,248,245,0.72)_0%,rgba(255,248,245,0.28)_46%,rgba(255,248,245,0)_78%)]" />
        <div className="absolute -right-40 top-24 h-[34rem] w-[34rem] rounded-full bg-blush/20 blur-3xl animate-pulse-soft" />
        <div className="absolute -left-32 top-1/3 h-[26rem] w-[26rem] rounded-full bg-lavender/40 blur-3xl" />
        <div className="grid-floor absolute -right-24 bottom-0 hidden h-[26rem] w-[46rem] opacity-40 lg:block" />
        <div className="dot-grid absolute inset-y-0 right-0 w-1/2 opacity-30 [mask-image:radial-gradient(ellipse_at_70%_45%,black_0%,transparent_68%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream to-transparent" />
      </div>

      <div className="container-lux relative z-10 grid items-center gap-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
        <motion.div
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          className="relative z-10 max-w-2xl"
        >
          <motion.p variants={item} className="eyebrow text-plum/70">
            <Sparkle className="h-3 w-3 text-blush" />
            Software engineering · Education
          </motion.p>

          <motion.h1
            variants={item}
            className="display text-3d mt-6 text-[clamp(3.1rem,8.4vw,6.4rem)] text-plum"
          >
            <span className="block font-light italic text-plum/65 text-[0.5em] tracking-[-0.02em]">
              Hello, I&apos;m
            </span>
            <span className="relative mt-1 inline-block text-balance">
              Arisha Qamar
              <svg
                aria-hidden="true"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute -bottom-3 left-0 h-3 w-full text-blush"
              >
                <path
                  d="M3 9C78 2.5 204 2.5 297 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 text-[9px] font-semibold uppercase tracking-[0.23em] text-charcoal/70 sm:text-[10px]"
          >
            <span>Software Engineer</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-blush" />
            <span>Computer Science Instructor</span>
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-pretty text-[0.95rem] leading-[1.85] text-charcoal/70 sm:text-base"
          >
            {siteConfig.description}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a href="#about" className="btn btn-plum group">
              Explore My Journey
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a href="#contact" className="btn btn-outline group">
              Contact Me
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-9 flex items-center gap-2.5 text-[9px] font-medium uppercase tracking-[0.18em] text-charcoal/50"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blush opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blush" />
            </span>
            Open to teaching, technology &amp; collaboration
          </motion.div>

          <motion.div
            variants={item}
            className="mt-14 hidden items-center gap-4 sm:flex"
          >
            <span className="relative block h-12 w-px overflow-hidden bg-plum/15">
              <span className="absolute inset-x-0 top-0 h-4 animate-[scrollLine_2.4s_ease-in-out_infinite] bg-plum/60" />
            </span>
            <span className="text-[8px] font-semibold uppercase tracking-[0.3em] text-charcoal/40">
              Scroll to explore
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[380px] sm:max-w-[430px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[124%] w-[124%] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="absolute inset-0 rounded-full border border-plum/10" />
            <div className="absolute inset-7 rounded-full border border-dashed border-blush/35 animate-spin-slow" />
            <div className="absolute inset-16 rounded-full border border-plum/[0.07]" />
          </div>

          <FlowerLine className="pointer-events-none absolute -left-10 -top-10 z-0 h-24 w-24 text-plum/15 animate-float-slower" />

          <div className="scene">
            <Tilt3D max={9} scale={1.015} className="relative">
              <div className="relative w-full [transform-style:preserve-3d] sm:aspect-[4/5]">
                <div
                  aria-hidden="true"
                  className="layer-3d hidden opacity-70 sm:block"
                  style={{
                    transform:
                      "translateZ(-96px) translateY(34px) rotate(-7.5deg) scale(0.93)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="layer-3d hidden opacity-85 sm:block"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(232,168,184,0.55), rgba(246,221,227,0.4))",
                    transform:
                      "translateZ(-48px) translateY(-20px) rotate(4.5deg) scale(0.96)",
                  }}
                />

                <div className="card-3d relative flex flex-col overflow-hidden rounded-[2.4rem] p-6 sm:absolute sm:inset-0 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="dot-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_80%_10%,black,transparent_60%)]"
                  />

                  <div className="relative flex items-center justify-between gap-3">
                    <span className="text-[8px] font-semibold uppercase tracking-[0.28em] text-plum/45">
                      Portfolio · 2026
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-plum/10 bg-cream/70 text-blush">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="relative mt-6 flex items-center gap-4 [transform:translateZ(34px)]">
                    <span className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-plum/12 bg-lavender/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_18px_28px_-24px_rgba(84,43,74,0.8)]">
                      <span className="font-serif text-2xl italic leading-none tracking-[-0.04em] text-plum">
                        AQ
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-[3px] rounded-[0.85rem] border border-cream/70"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[8px] font-semibold uppercase tracking-[0.24em] text-plum/50">
                        Software Engineer
                      </p>
                      <p className="mt-1 font-serif text-[1.6rem] leading-tight text-plum">
                        Arisha Qamar
                      </p>
                    </div>
                  </div>

                  <div className="relative mt-6 h-px w-full bg-plum/10" />

                  <p className="relative mt-5 font-serif text-[1.55rem] leading-[1.25] text-plum">
                    Code, classroom
                    <br />
                    &amp; <em className="italic text-plum/55">curiosity.</em>
                  </p>

                  <div className="relative mt-5 flex flex-wrap gap-1.5">
                    {skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="rounded-full border border-plum/10 bg-cream/65 px-2.5 py-1 text-[9px] font-medium tracking-[0.04em] text-plum/70"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>

                  <div className="relative mt-5 flex items-center gap-3 rounded-2xl border border-plum/10 bg-cream/60 px-3.5 py-2.5">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blush opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-blush" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[7px] font-semibold uppercase tracking-[0.2em] text-plum/45">
                        Currently
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-plum/75">
                        {experience[0].role} · {experience[0].institution}
                      </p>
                    </div>
                  </div>

                  <div className="relative mt-auto pt-5">
                    <div className="grid grid-cols-3 divide-x divide-plum/10 rounded-2xl border border-plum/10 bg-cream/55 py-3 text-center backdrop-blur-sm">
                      {highlights.map((entry) => (
                        <div key={entry.label} className="px-2">
                          <p className="font-serif text-xl leading-none text-plum">
                            {entry.value}
                          </p>
                          <p className="mt-1 text-[7px] font-semibold uppercase leading-tight tracking-[0.16em] text-plum/45">
                            {entry.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {siteConfig.floatingLabels.map((chip, index) => (
                <div
                  key={chip.label}
                  aria-hidden="true"
                  className={`pointer-events-none absolute z-20 hidden sm:block [transform:translateZ(52px)] ${chip.className}`}
                >
                  <motion.div
                    animate={
                      reduceMotion ? undefined : { y: [0, index === 1 ? 9 : -9, 0] }
                    }
                    transition={{
                      duration: 5.5 + index,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                      delay: index * 0.6,
                    }}
                    className="flex items-center gap-2 rounded-full border border-plum/10 bg-cream/90 px-3.5 py-2.5 shadow-[0_18px_38px_-24px_rgba(84,43,74,0.75)] backdrop-blur-md"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-blush"
                    />
                    <span className="whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.18em] text-plum/80">
                      {chip.label}
                    </span>
                  </motion.div>
                </div>
              ))}
            </Tilt3D>
          </div>
        </motion.div>
      </div>

      <div className="container-lux relative z-10 mt-20 hidden items-center justify-between border-t border-plum/10 pt-5 text-[8px] font-semibold uppercase tracking-[0.28em] text-charcoal/35 md:flex">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-3 w-3 text-blush" aria-hidden="true" />
          Code · Classroom · Curiosity
        </span>
        <span>Software Engineering · Education</span>
        <span className="inline-flex items-center gap-2 text-plum/45">
          <Waves className="h-3 w-3" aria-hidden="true" />
          Move your cursor across the water
        </span>
      </div>
    </section>
  );
}
