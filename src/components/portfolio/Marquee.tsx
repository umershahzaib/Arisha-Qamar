import { Sparkle } from "@/components/portfolio/Monogram";

const words = [
  "Software Engineering",
  "Computer Science Education",
  "Programming",
  "IT Lab Instruction",
  "Teaching & Learning",
];

export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-plum/10 bg-lavender/20 py-4 sm:py-5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-cream to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-cream to-transparent sm:w-32" />

      <div className="marquee-track flex w-max">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center"
            aria-hidden={group === 1 ? "true" : undefined}
          >
            {words.map((word) => (
              <span
                key={`${group}-${word}`}
                className="flex items-center gap-6 px-6 sm:gap-8 sm:px-8"
              >
                <span className="whitespace-nowrap font-serif text-lg italic tracking-[-0.01em] text-plum/75 sm:text-xl">
                  {word}
                </span>
                <Sparkle className="h-2.5 w-2.5 shrink-0 text-blush" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
