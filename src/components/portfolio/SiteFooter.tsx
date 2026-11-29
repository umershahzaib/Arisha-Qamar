import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/portfolio/SocialIcons";
import { siteConfig } from "@/data/site";
import { Monogram, Sparkle } from "@/components/portfolio/Monogram";

const socialPlaceholders = [
  {
    label: "LinkedIn",
    icon: LinkedInIcon,
    note: "Add your LinkedIn profile URL",
  },
  {
    label: "GitHub",
    icon: GitHubIcon,
    note: "Add your GitHub profile URL",
  },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-charcoal text-cream">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-plum/50 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-[26rem] w-[26rem] rounded-full bg-blush/10 blur-3xl" />
        <div className="dot-grid-light absolute inset-0 opacity-15 [mask-image:radial-gradient(ellipse_at_70%_20%,black,transparent_65%)]" />
      </div>

      <div className="container-lux relative z-10 pb-8 pt-16 sm:pt-20">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-3">
              <Monogram
                tone="dark"
                className="h-11 w-11 text-lg"
              />
              <p className="text-[8px] font-semibold uppercase tracking-[0.3em] text-cream/40">
                Portfolio · 2026
              </p>
            </div>

            <h2 className="mt-8 max-w-xl text-[clamp(2.7rem,6vw,4.8rem)] leading-[0.92] tracking-[-0.03em] text-cream">
              Let&apos;s create
              <br />
              something <em className="italic text-blush">meaningful.</em>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/55">
              {siteConfig.tagline}. Open to conversations about teaching,
              technology, and thoughtful collaboration.
            </p>

            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.24em] text-blush transition-colors hover:text-cream"
            >
              <Sparkle className="h-2.5 w-2.5" />
              Start a conversation
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-12 lg:pt-2">
            <div>
              <p className="text-[8px] font-semibold uppercase tracking-[0.26em] text-cream/35">
                Explore
              </p>
              <ul className="mt-5 space-y-3">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="link-underline text-[11px] font-medium uppercase tracking-[0.14em] text-cream/65 transition-colors hover:text-blush"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[8px] font-semibold uppercase tracking-[0.26em] text-cream/35">
                Connect
              </p>
              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href="#contact"
                    className="link-underline inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-cream/65 transition-colors hover:text-blush"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email
                  </a>
                </li>
                {socialPlaceholders.map((social) => {
                  const Icon = social.icon;
                  return (
                    <li key={social.label}>
                      <span
                        title={social.note}
                        aria-label={`${social.label} — link placeholder`}
                        aria-disabled="true"
                        className="inline-flex cursor-default items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-cream/40"
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        {social.label}
                        <span className="rounded-full border border-cream/10 px-1.5 py-0.5 text-[6px] tracking-[0.12em] text-cream/30">
                          Soon
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-cream/40">
            Designed with care for Arisha Qamar.
          </p>
          <div className="flex items-center gap-5">
            <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-cream/30">
              © {year} Arisha Qamar
            </p>
            <a
              href="#home"
              className="group inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-cream/45 transition-colors hover:text-blush"
            >
              Back to top
              <span className="grid h-7 w-7 place-items-center rounded-full border border-cream/15 transition-colors group-hover:border-blush/50">
                <ArrowUp className="h-3 w-3" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
