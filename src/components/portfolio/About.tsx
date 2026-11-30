import { BookOpen, GraduationCap, Sparkles } from "lucide-react";
import { Reveal } from "@/components/portfolio/Reveal";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { Tilt3D } from "@/components/portfolio/Tilt3D";
import { FlowerLine, Monogram, Sparkle } from "@/components/portfolio/Monogram";

const tags = ["Software Engineering", "Education", "IT Instruction"];

export function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-32 top-1/4 h-[30rem] w-[30rem] rounded-full bg-blush/10 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-[24rem] w-[24rem] rounded-full bg-lavender/25 blur-3xl" />
      </div>

      <div className="container-lux grid items-center gap-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-[430px]">
          <div
            aria-hidden="true"
            className="dot-grid absolute -right-5 -top-6 h-24 w-24 opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute -left-8 top-24 h-28 w-28 rounded-full border border-plum/10"
          />
          <FlowerLine className="absolute -bottom-14 -right-10 h-28 w-28 text-plum/15" />

          <div className="scene">
            <Tilt3D max={9}>
              <div className="card-3d relative overflow-hidden rounded-[2rem] p-7 sm:p-8">
                <div
                  aria-hidden="true"
                  className="dot-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_85%_8%,black,transparent_62%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -right-12 h-44 w-44 rounded-full bg-blush/25 blur-3xl"
                />

                <div className="relative flex items-center justify-between gap-4">
                  <span className="eyebrow text-plum/55">
                    <Sparkle className="h-2.5 w-2.5 text-blush" />
                    The approach
                  </span>
                  <Monogram className="h-10 w-10 text-sm" />
                </div>

                <blockquote className="relative mt-8">
                  <p className="font-serif text-[1.7rem] leading-[1.28] text-plum sm:text-[1.85rem]">
                    Making complex ideas feel{" "}
                    <em className="italic text-plum/60">clear</em> — and helping
                    students build{" "}
                    <em className="italic text-plum/60">confidence</em> with
                    technology.
                  </p>
                </blockquote>

                <div className="relative mt-8 h-px w-full bg-plum/10" />

                <div className="relative mt-5 flex items-end justify-between gap-4">
                  <span className="font-serif text-lg italic leading-none text-plum">
                    Arisha Qamar
                  </span>
                  <span className="text-right text-[8px] font-semibold uppercase leading-[1.7] tracking-[0.2em] text-charcoal/45">
                    Software Engineer
                    <br />
                    CS Instructor
                  </span>
                </div>
              </div>
            </Tilt3D>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="lift-3d rounded-2xl border border-plum/10 bg-cream/80 p-4 backdrop-blur-sm">
              <GraduationCap
                className="h-5 w-5 text-plum/70"
                aria-hidden="true"
              />
              <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-plum/55">
                Degree
              </p>
              <p className="mt-1 font-serif text-[1.05rem] leading-snug text-plum">
                B.S. Software Engineering
              </p>
              <p className="mt-1 text-[10px] leading-relaxed text-charcoal/50">
                Indus University, Karachi
              </p>
            </div>
            <div className="lift-3d rounded-2xl border border-plum/10 bg-lavender/25 p-4">
              <BookOpen
                className="h-5 w-5 text-plum/70"
                aria-hidden="true"
              />
              <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-plum/55">
                Education
              </p>
              <p className="mt-1 font-serif text-[1.05rem] leading-snug text-plum">
                Associate Degree in Education
              </p>
              <p className="mt-1 text-[10px] leading-relaxed text-charcoal/50">
                University of Karachi
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionHeading
              eyebrow="01 — About me"
              title="A Little"
              accent="About Me"
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-8 space-y-5">
            <p className="text-pretty text-[0.95rem] leading-[1.9] text-charcoal/72 sm:text-base">
              I am a <strong className="font-semibold text-plum">Software Engineering</strong>{" "}
              graduate from Indus University, Karachi, with an academic
              background in education through the Associate Degree in Education
              at the University of Karachi.
            </p>
            <p className="text-pretty text-[0.95rem] leading-[1.9] text-charcoal/72 sm:text-base">
              My work sits at the intersection of technology and teaching. I
              have experience in classroom teaching and IT lab instruction, and
              I currently serve as an{" "}
              <strong className="font-semibold text-plum">Instructor</strong> at
              Jinnah Polytechnic Institute.
            </p>
            <p className="text-pretty text-[0.95rem] leading-[1.9] text-charcoal/72 sm:text-base">
              What drives me is simple: making complex ideas feel clear and
              helping students build the confidence to create with technology.
              Whether I am writing code or guiding a classroom, I care about
              thoughtful work and steady growth.
            </p>
          </Reveal>

          <Reveal delay={0.14} className="mt-8 flex flex-wrap gap-2.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-2 rounded-full border border-plum/12 bg-cream/60 px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-plum/70"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-blush"
                />
                {tag}
              </span>
            ))}
          </Reveal>

          <Reveal
            delay={0.2}
            className="mt-10 flex items-center gap-4 border-t border-plum/10 pt-6"
          >
            <span className="font-serif text-3xl italic leading-none text-plum">
              Arisha Qamar
            </span>
            <span className="h-8 w-px bg-plum/15" aria-hidden="true" />
            <span className="text-[8px] font-semibold uppercase tracking-[0.24em] text-charcoal/45">
              Software Engineer
              <br />
              Computer Science Instructor
            </span>
            <Sparkles
              className="ml-auto h-4 w-4 text-blush"
              aria-hidden="true"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
