"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Monogram } from "@/components/portfolio/Monogram";
import { siteConfig } from "@/data/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = siteConfig.nav
      .map((item) => document.getElementById(item.href.replace("#", "")))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: "-32% 0px -56% 0px", threshold: [0, 0.15, 0.4] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-[background-color,border-color,box-shadow] duration-500 ${
          scrolled
            ? "border-b border-plum/10 bg-cream/85 shadow-[0_10px_40px_-28px_rgba(84,43,74,0.45)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-lux flex h-20 items-center justify-between gap-6">
          <a
            href="#home"
            aria-label="Arisha Qamar — back to top"
            className="group flex items-center gap-3"
          >
            <Monogram className="h-11 w-11 text-lg transition-transform duration-500 group-hover:-rotate-6" />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[1.15rem] tracking-[-0.02em] text-plum">
                Arisha Qamar
              </span>
              <span className="mt-1.5 text-[7.5px] font-semibold uppercase tracking-[0.3em] text-charcoal/45">
                Software Engineer
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {siteConfig.nav.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative py-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isActive
                      ? "text-plum"
                      : "text-charcoal/60 hover:text-plum"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-blush transition-all duration-300 ${
                      isActive
                        ? "scale-100 opacity-100"
                        : "scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <a href="#contact" className="btn btn-plum btn-sm">
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-plum/15 bg-cream/60 text-plum backdrop-blur transition-colors hover:border-plum/35 hover:bg-lavender/30 lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-[80] lg:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute inset-0 bg-cream" />
            <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-blush/30 blur-3xl" />
            <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-lavender/50 blur-3xl" />

            <div className="relative flex h-full flex-col">
              <div className="container-lux flex h-20 items-center justify-between border-b border-plum/10">
                <a
                  href="#home"
                  onClick={closeMenu}
                  className="flex items-center gap-3"
                  aria-label="Arisha Qamar — back to top"
                >
                  <Monogram className="h-10 w-10 text-base" />
                  <span className="font-serif text-lg text-plum">Arisha Qamar</span>
                </a>
                <button
                  type="button"
                  onClick={closeMenu}
                  autoFocus
                  aria-label="Close navigation menu"
                  className="grid h-11 w-11 place-items-center rounded-full border border-plum/15 bg-cream text-plum transition-colors hover:bg-lavender/30"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile navigation links"
                className="container-lux flex flex-1 flex-col justify-center py-8"
              >
                <ul className="space-y-1">
                  {siteConfig.nav.map((item, index) => (
                    <motion.li
                      key={item.href}
                      initial={
                        reduceMotion ? false : { opacity: 0, y: 18 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.08 + index * 0.06,
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={closeMenu}
                        className="group flex items-baseline gap-4 border-b border-plum/8 py-4 text-plum transition-colors hover:text-plum-soft"
                      >
                        <span className="w-6 text-[9px] font-semibold tracking-[0.2em] text-blush">
                          0{index + 1}
                        </span>
                        <span className="font-serif text-[2rem] leading-none sm:text-[2.5rem]">
                          {item.label}
                        </span>
                        <ArrowUpRight className="ml-auto h-4 w-4 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-60" />
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="container-lux pb-10">
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="btn btn-plum w-full"
                >
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-6 text-center text-[8px] font-semibold uppercase tracking-[0.28em] text-charcoal/45">
                  Software Engineer · Computer Science Instructor
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
