import {
  ArrowUpRight,
  GraduationCap,
  Monitor,
  Presentation,
  type LucideIcon,
} from "lucide-react";
import { experience, type ExperienceIcon } from "@/data/site";
import { Reveal } from "@/components/portfolio/Reveal";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { Tilt3D } from "@/components/portfolio/Tilt3D";
import { FlowerLine, Sparkle } from "@/components/portfolio/Monogram";

const icons: Record<ExperienceIcon, LucideIcon> = {
  presentation: Presentation,
  monitor: Monitor,
  teacher: GraduationCap,
};

export function Experience() {
  const current = experience[0];
  const previous = experience.slice(1);
  const CurrentIcon = icons[current.icon];

  return (
    <section id="experience" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-lavender/20 blur-3xl" />
      </div>

      <div className="container-lux">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="03 — Professional path"
              title="Professional"
              accent="Experience"
            />
          </Reveal>
          <Reveal delay={0.1} className="max-w-xs md:pb-2 md:text-right">
            <p className="text-sm leading-relaxed text-charcoal/60">
              A path that moves between the classroom, the lab, and the
              practice of technology.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-14">
          <article className="card-3d-dark grain relative overflow-hidden rounded-[2rem] bg-plum p-7 text-cream shadow-[0_40px_100px_-60px_rgba(84,43,74,0.9)] sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blush/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="dot-grid-light absolute inset-y-0 right-0 w-1/2 opacity-25 [mask-image:linear-gradient(to_left,black,transparent)]"
            />
            <FlowerLine className="absolute -bottom-10 -right-4 h-40 w-40 text-cream/10" />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 right-8 font-serif text-[10rem] italic leading-none text-cream/[0.05] sm:text-[14rem]"
            >
              01
            </span>

            <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-blush/35 bg-blush/15 px-3.5 py-1.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-blush">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-blush"
                    />
                    Current position
                  </span>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-cream/55">
                    {current.period}
                  </span>
                </div>

                <h3 className="mt-7 font-serif text-[2.2rem] leading-none sm:text-[2.8rem]">
                  {current.role}
                </h3>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-blush">
                  {current.institution}
                </p>
                <p className="mt-6 max-w-lg text-sm leading-relaxed text-cream/70">
                  {current.description}
                </p>

                <div className="mt-8 flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.22em] text-cream/35">
                  <Sparkle className="h-2.5 w-2.5 text-blush" />
                  Teaching · Technology · Growth
                </div>
              </div>

              <div className="grid h-16 w-16 place-items-center rounded-2xl border border-cream/15 bg-cream/5 text-blush backdrop-blur-sm sm:h-20 sm:w-20">
                <CurrentIcon className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {previous.map((entry, index) => {
            const Icon = icons[entry.icon];

            return (
              <Reveal
                key={`${entry.role}-${entry.institution}`}
                delay={0.08 + index * 0.08}
                className="h-full"
              >
                <Tilt3D max={5} scale={1.005} className="h-full">
                  <article className="group relative h-full overflow-hidden rounded-[1.7rem] border border-plum/10 bg-cream/75 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-blush/60 hover:shadow-[0_30px_70px_-50px_rgba(84,43,74,0.7)] sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid h-12 w-12 place-items-center rounded-xl border border-plum/10 bg-lavender/30 text-plum/80 transition-colors duration-500 group-hover:bg-blush/40">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="text-right">
                        <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-plum/45">
                          Previous
                        </p>
                        <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-charcoal/55">
                          {entry.period}
                        </p>
                      </div>
                    </div>

                    <h3 className="mt-7 font-serif text-[1.65rem] leading-tight text-plum">
                      {entry.role}
                    </h3>
                    <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-plum/55">
                      {entry.institution}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-charcoal/60">
                      {entry.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-plum/10 pt-4">
                      <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-charcoal/35">
                        Experience
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-plum/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blush"
                        aria-hidden="true"
                      />
                    </div>
                  </article>
                </Tilt3D>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
