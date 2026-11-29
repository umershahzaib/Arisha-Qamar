import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Monogram, Sparkle } from "@/components/portfolio/Monogram";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-24 text-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-blush/20 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-lavender/40 blur-3xl" />
        <div className="dot-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_65%)]" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <Monogram className="h-16 w-16 text-2xl" />
        <p className="eyebrow mt-8 text-plum/60">
          <Sparkle className="h-2.5 w-2.5 text-blush" />
          404 · Page not found
        </p>
        <h1 className="display mt-5 max-w-2xl text-[clamp(2.8rem,7vw,5rem)] text-plum">
          This page isn&apos;t part of the{" "}
          <em className="italic text-plum-soft">story.</em>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-charcoal/60">
          The page you were looking for may have moved or never existed. Let us
          guide you back to the beginning.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-plum group">
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Return home
          </Link>
          <Link href="/#contact" className="btn btn-outline group">
            Get in touch
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
