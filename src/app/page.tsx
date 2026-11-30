import { About } from "@/components/portfolio/About";
import { Contact } from "@/components/portfolio/Contact";
import { CursorGlow } from "@/components/portfolio/CursorGlow";
import { Education } from "@/components/portfolio/Education";
import { Experience } from "@/components/portfolio/Experience";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee } from "@/components/portfolio/Marquee";
import { SakuraPetals } from "@/components/portfolio/SakuraPetals";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { Services } from "@/components/portfolio/Services";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { SiteHeader } from "@/components/portfolio/SiteHeader";
import { Skills } from "@/components/portfolio/Skills";
import { siteConfig } from "@/data/site";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: "Software Engineer & Computer Science Instructor",
  description: siteConfig.description,
  email: siteConfig.contact.email.value,
  url: siteConfig.url,
  knowsAbout: [
    "Software Engineering",
    "Computer Science Education",
    "Programming",
    "C",
    "C++",
    "Java",
    "JavaScript",
    "C#",
    "Python",
    "MySQL",
  ],
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Indus University, Karachi",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "University of Karachi",
    },
  ],
  worksFor: {
    "@type": "Organization",
    name: "Jinnah Polytechnic Institute",
  },
  hasOccupation: [
    {
      "@type": "Occupation",
      name: "Software Engineer",
    },
    {
      "@type": "Occupation",
      name: "Computer Science Instructor",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <SakuraPetals />
      <SiteHeader />

      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Services />
        <Contact />
      </main>

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </>
  );
}
