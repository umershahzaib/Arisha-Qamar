# Arisha Qamar — Portfolio

A premium, editorial portfolio for **Arisha Qamar**, a Software Engineering
graduate and Computer Science Instructor. Built with the Next.js App Router,
TypeScript, Tailwind CSS v4, Framer Motion, GSAP ScrollTrigger, Lucide icons and
an interactive WebGL2 water surface.

**Positioning:** Software Engineer · Computer Science Instructor  
**Tone:** Warm, feminine, editorial, professional — not a generic student template.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

Copy `.env.example` to `.env.local` if you want to set the public site URL or
connect the contact form to a delivery service.

---

## What is included

| Area | Details |
| --- | --- |
| Hero | Editorial split layout, animated blush/lavender atmosphere, tilting 3D identity card, floating role labels, two CTAs, entrance animation |
| About | Split panel/text layout, 3D quote card, degree cards, professional introduction, credentials, signature |
| Education | Five-step vertical timeline with GSAP ScrollTrigger line drawing and staggered reveals |
| Experience | Current-position feature card plus two previous-role cards, using only the supplied facts |
| Skills | Interactive deep-plum section for C, C++, Java, JavaScript, C#, Python and MySQL — no invented percentages |
| What I Do | Three service cards: Computer Science Education, Programming & Software Development, IT Lab Instruction |
| Contact | Email card, validated form, success/error states, optional Resend or webhook delivery |
| Footer | Editorial wordmark, navigation, email link, back-to-top |
| Motion | Framer Motion reveals, GSAP timeline, pointer-driven 3D tilt, falling sakura petals, scroll progress, desktop cursor glow, marquee, reduced-motion support |
| Water | WebGL2 GPU water surface in the hero: a half-float wave simulation with pointer trails, refraction, caustics, fresnel and specular highlights, plus a CSS fallback |
| SEO | Metadata, Open Graph image, Person JSON-LD, sitemap, robots, semantic landmarks |
| Accessibility | Skip link, focus-visible styles, labelled form fields, error announcements, keyboard-friendly menu |

---

## Project structure

```
src/
  app/
    layout.tsx          document shell, fonts and metadata
    page.tsx            single-page portfolio composition + Person JSON-LD
    globals.css         design tokens, base styles and shared utilities
    not-found.tsx       404 page
    opengraph-image.tsx generated social share image
    sitemap.ts, robots.ts, icon.svg
    api/contact/route.ts form validation + optional delivery
  components/portfolio/
    SiteHeader.tsx      sticky navigation, active-section state, mobile menu
    Hero.tsx            first-screen experience
    Marquee.tsx         editorial role ribbon
    About.tsx           professional introduction
    Education.tsx       GSAP-powered timeline
    Experience.tsx      current and previous roles
    Skills.tsx          interactive skill cards
    Services.tsx        three service cards
    Contact.tsx         email details + validated form
    SiteFooter.tsx      footer, navigation and email link
    Tilt3D.tsx          pointer-driven 3D card tilt
    SakuraPetals.tsx    decorative falling petal layer
    ScrollProgress.tsx
    CursorGlow.tsx
    Reveal.tsx
    SectionHeading.tsx
    Monogram.tsx
    WaterSurface.tsx    interactive WebGL water backdrop
    water/
      WaterEngine.ts    wave simulation, pointer trails, render loop
      shaders.ts        simulation + refraction GLSL
      scene.ts          painted underwater scene texture
  data/site.ts          all editable content in one place
```

---

## Editing content

All copy, navigation, education, experience, skills, services and contact
details live in **`src/data/site.ts`**.

### Contact details

The site shows a single contact channel — email:

- `arishaqamar03@gmail.com`

Update it in `siteConfig.contact.email` inside `src/data/site.ts`. The contact
form on the page uses the same inbox for delivery (see below).

### 3D motion

`src/components/portfolio/Tilt3D.tsx` powers the pointer-driven tilt used by the
hero card, About panel, service cards and previous-role cards. It only reacts to
mouse input and stays static when the visitor prefers reduced motion.

### Interactive water surface

The hero backdrop is a real GPU water simulation, not a looping video:

- **Simulation** — `water/WaterEngine.ts` ping-pongs a half-float height field
  through two WebGL2 render targets using the wave equation. Pointer movement
  is sampled every frame and injected as pressure splats along the gesture, so
  fast cursor movements leave a continuous fluid trail instead of dots.
- **Rendering** — `water/shaders.ts` derives a normal map from the height field
  with central differences, then refracts a painted underwater scene with
  chromatic fringing, fresnel reflection, moving caustics and a specular sun
  highlight.
- **Scene** — `water/scene.ts` paints the sakura line art, petal rings and
  colour washes that sit beneath the surface. Keeping it in a texture makes the
  per-pixel render pass cheap.
- **Performance** — the simulation is capped at 384px, the canvas is capped at
  a pixel budget and 1.75× device ratio, and both the render loop and the
  message pump pause when the hero is off-screen or the tab is hidden.
- **Fallback** — browsers without WebGL2 or renderable half-float textures see
  a static CSS gradient (`water-fallback` in `globals.css`). Visitors who
  prefer reduced motion get one calm still frame with no animation.

Tuning lives at the bottom of `WaterEngine.resize()` / `renderFrame()` (pixel
budgets, normal strength, refraction) and in the splat calls in
`emitPointerSplats()` / `step()` (ripple strength and radius).

### Contact form delivery

`src/app/api/contact/route.ts` validates every submission server-side. To receive
messages, configure one of these in `.env.local`:

1. **Resend** — `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`
2. **Webhook** — `CONTACT_WEBHOOK_URL`

Without a delivery provider the endpoint still validates and accepts the
submission, so the UI remains fully testable. No message is emailed.

---

## Design tokens

| Token | Value | Use |
| --- | --- | --- |
| `cream` | `#FFF8F5` | Primary background |
| `blush` | `#E8A8B8` | Highlights, accents, interactive states |
| `plum` | `#542B4A` | Headings, buttons, feature sections |
| `lavender` | `#D8C3D5` | Cards, subtle backgrounds |
| `charcoal` | `#28212B` | Body text |
| `berry` | `#963D55` | Form errors |

Typography: **Cormorant Garamond** for editorial display and **Inter** for body/UI.

---

## Notes

- No fabricated achievements, employers, dates, percentages or contact details.
- Experience descriptions stay within the facts supplied in the brief.
- The site is a single page with anchor navigation; the 404 page links back home.
- Animations respect `prefers-reduced-motion`.
