"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { PortraitPlaceholder } from "@/components/portfolio/PortraitPlaceholder";
import { FlowerLine, Sparkle } from "@/components/portfolio/Monogram";
import { siteConfig } from "@/data/site";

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

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40"
    >
      {/* ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_78%_8%,rgba(232,168,184,0.3)_0%,rgba(255,248,245,0)_52%),radial-gradient(90%_80%_at_8%_30%,rgba(216,195,213,0.34)_0%,rgba(255,248,245,0)_58%)]" />
        <div className="absolute -right-40 top-24 h-[34rem] w-[34rem] rounded-full bg-blush/20 blur-3xl animate-pulse-soft" />
        <div className="absolute -left-32 top-1/3 h-[26rem] w-[26rem] rounded-full bg-lavender/40 blur-3xl" />
        <div className="dot-grid absolute inset-y-0 right-0 w-1/2 opacity-30 [mask-image:radial-gradient(ellipse_at_70%_45%,black_0%,transparent_68%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream to-transparent" />
      </div>

      <div className="container-lux relative z-10 grid items-center gap-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-8">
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
            className="display mt-6 text-[clamp(3.5rem,9vw,7rem)] text-plum"
          >
            <span className="block font-light italic text-plum/65 text-[0.52em] tracking-[-0.02em]">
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
          initial={
            reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[420px] lg:max-w-[450px]"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-x-5 -bottom-5 -top-5 rounded-t-[999px] rounded-b-[2rem] border border-plum/12"
          />
          <div
            aria-hidden="true"
            className="dot-grid absolute -right-4 -top-7 h-24 w-24 opacity-40"
          />
          <FlowerLine
            className="absolute -bottom-10 -left-12 h-32 w-32 text-plum/20 animate-float-slower"
          />

          <PortraitPlaceholder variant="hero" />

          {siteConfig.floatingLabels.map((chip, index) => (
            <motion.div
              key={chip.label}
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, index === 1 ? 8 : -8, 0] }
              }
              transition={{
                duration: 5.5 + index,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: index * 0.6,
              }}
              className={`absolute z-20 flex items-center gap-2 rounded-full border border-plum/10 bg-cream/90 px-3.5 py-2.5 shadow-[0_14px_34px_-22px_rgba(84,43,74,0.65)] backdrop-blur-md sm:px-4 ${chip.className}`}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-blush"
              />
              <span className="whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.18em] text-plum/80 sm:text-[9px]">
                {chip.label}
              </span>
            </motion.div>
          ))}

          <div
            aria-hidden="true"
            className="absolute -right-9 top-1/3 hidden [writing-mode:vertical-rl] text-[8px] font-semibold uppercase tracking-[0.4em] text-plum/35 xl:block"
          >
            Portfolio · 2026
          </div>
        </motion.div>
      </div>

      <div className="container-lux relative z-10 mt-20 hidden items-center justify-between border-t border-plum/10 pt-5 text-[8px] font-semibold uppercase tracking-[0.28em] text-charcoal/35 md:flex">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-3 w-3 text-blush" aria-hidden="true" />
          Code · Classroom · Curiosity
        </span>
        <span>Software Engineering · Education</span>
      </div>
    </section>
  );
}
