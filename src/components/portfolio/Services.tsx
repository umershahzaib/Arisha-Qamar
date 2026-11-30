import {
  ArrowUpRight,
  Code2,
  GraduationCap,
  Monitor,
  type LucideIcon,
} from "lucide-react";
import { services, type ServiceIcon } from "@/data/site";
import { Reveal } from "@/components/portfolio/Reveal";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { Tilt3D } from "@/components/portfolio/Tilt3D";
import { Sparkle } from "@/components/portfolio/Monogram";

const icons: Record<ServiceIcon, LucideIcon> = {
  education: GraduationCap,
  development: Code2,
  lab: Monitor,
};

export function Services() {
  return (
    <section id="services" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-40 top-20 h-[26rem] w-[26rem] rounded-full bg-blush/10 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-lavender/20 blur-3xl" />
      </div>

      <div className="container-lux">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="05 — What I do"
              title="What I"
              accent="Do"
            />
          </Reveal>
          <Reveal delay={0.1} className="max-w-xs md:pb-2 md:text-right">
            <p className="text-sm leading-relaxed text-charcoal/60">
              Three connected spaces where technology becomes something people
              can understand and use.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.icon];

            return (
              <Reveal
                key={service.title}
                delay={0.06 + index * 0.08}
                className="h-full"
              >
                <Tilt3D max={6} scale={1.005} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-plum/10 bg-cream/70 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-plum hover:bg-plum hover:shadow-[0_36px_80px_-55px_rgba(84,43,74,0.85)] sm:p-8">
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blush via-lavender to-blush opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />

                    <div className="flex items-start justify-between gap-4">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-plum/10 bg-lavender/35 text-plum transition-colors duration-500 group-hover:border-blush/30 group-hover:bg-blush/15 group-hover:text-blush">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-serif text-4xl italic leading-none text-plum/10 transition-colors duration-500 group-hover:text-cream/15"
                      >
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-8 font-serif text-[1.65rem] leading-tight text-plum transition-colors duration-500 group-hover:text-cream">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/60 transition-colors duration-500 group-hover:text-cream/65">
                      {service.description}
                    </p>

                    <div className="mt-auto pt-8">
                      <div className="h-px w-full bg-plum/10 transition-colors duration-500 group-hover:bg-cream/15" />
                      <p className="mt-4 text-[8px] font-semibold uppercase tracking-[0.18em] text-plum/45 transition-colors duration-500 group-hover:text-blush/80">
                        {service.focus}
                      </p>
                    </div>
                  </article>
                </Tilt3D>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12} className="mt-12 flex justify-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.24em] text-plum/60 transition-colors hover:text-plum"
          >
            <Sparkle className="h-2.5 w-2.5 text-blush" />
            Have something in mind? Let&apos;s connect
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
