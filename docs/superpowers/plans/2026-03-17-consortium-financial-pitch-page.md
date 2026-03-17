# Consortium Financial Pitch Page Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page pitch site for Studio 1299 targeting Consortium Financial, featuring an agency overview and three sample brand direction packages.

**Architecture:** Next.js App Router single page. Studio 1299 aesthetic (cream/warm) for agency sections, then a gradient transition into three Consortium Financial brand directions rendered by a reusable `BrandDirection` component. All copy centralized in data files, all fonts loaded via `next/font/google` CSS variables.

**Tech Stack:** Next.js 15, React 19, Tailwind CSS v4, Framer Motion, Google Fonts (8 families), deployed to Netlify.

**Spec:** `docs/superpowers/specs/2026-03-17-consortium-financial-pitch-page-design.md`

---

## File Map

| File | Responsibility |
|------|---------------|
| `src/app/layout.tsx` | Root layout, font CSS variables on `<html>`, metadata |
| `src/app/page.tsx` | Composes all sections in order |
| `src/app/globals.css` | Tailwind directives, Studio 1299 custom properties |
| `src/lib/fonts.ts` | All 8 Google Font declarations, CSS variable exports |
| `src/data/content.ts` | All copy for Studio 1299 sections (hero, process, portfolio, CTA) |
| `src/data/brands.tsxx` | Three BrandConfig objects + shared UI sample content + logo components |
| `src/components/ui/Container.tsx` | Max-width centered wrapper |
| `src/components/ui/Section.tsx` | Semantic `<section>` with vertical padding |
| `src/components/ui/Card.tsx` | Bordered card with hover lift |
| `src/components/ui/ColorSwatch.tsx` | Color circle/square with hex label |
| `src/components/ui/TypeSpecimen.tsx` | Font specimen display (heading, body, quote) |
| `src/components/sections/Hero.tsx` | Studio 1299 hero with headline + scroll indicator |
| `src/components/sections/Process.tsx` | 5-step horizontal flow |
| `src/components/sections/Portfolio.tsx` | 2x2 project card grid |
| `src/components/sections/Transition.tsx` | Gradient shift with centered text |
| `src/components/sections/BrandIntro.tsx` | "Consortium Financial" intro + positioning |
| `src/components/sections/BrandDirection.tsx` | Reusable brand system: logo, palette, type, UI samples |
| `src/components/sections/BrandVoice.tsx` | Shared brand voice / messaging pillars |
| `src/components/sections/WhichDirection.tsx` | Reverse gradient + conversation prompt |
| `src/components/sections/CTA.tsx` | Closing CTA with contact link |

---

### Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `tailwind.config.ts` (if needed for v4), `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`

- [ ] **Step 1: Initialize Next.js project**

Run from `/Users/matthewgoulet/ConsortiumFinancial`:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --no-import-alias --use-npm
```
When prompted, accept defaults. If it asks about Turbopack, say yes.

Expected: Project files created, `node_modules` installed.

- [ ] **Step 2: Install additional dependencies**

```bash
npm install framer-motion
```

Expected: `framer-motion` added to `package.json`.

- [ ] **Step 3: Verify dev server starts**

```bash
npm run dev
```

Expected: Server starts on `localhost:3000`, no errors.

- [ ] **Step 4: Clean boilerplate**

Replace `src/app/page.tsx` with:
```tsx
export default function Home() {
  return <main>Consortium Financial — Coming Soon</main>;
}
```

Strip default styles from `src/app/globals.css`, keeping only Tailwind directives:
```css
@import "tailwindcss";
```

- [ ] **Step 5: Verify clean state**

```bash
npm run dev
```

Visit `localhost:3000`. Expected: Plain text "Consortium Financial — Coming Soon" on white background.

- [ ] **Step 6: Commit**

```bash
git checkout -b feature/pitch-page
git add -A
git commit -m "chore: scaffold Next.js project with Tailwind and Framer Motion"
```

---

### Task 2: Fonts and Design Tokens

**Files:**
- Create: `src/lib/fonts.ts`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Create font declarations**

Create `src/lib/fonts.ts`:
```typescript
import { DM_Serif_Display, DM_Sans, Lora, Inter, Merriweather, Source_Sans_3, Cormorant_Garamond, Outfit } from "next/font/google";

// Studio 1299 fonts
export const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

export const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

// Direction A: Prairie Authority
export const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Direction B: Rooted Growth
export const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-merriweather",
  display: "swap",
});

export const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

// Direction C: Modern Institution
export const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const fontVariables = [
  dmSerifDisplay.variable,
  dmSans.variable,
  lora.variable,
  inter.variable,
  merriweather.variable,
  sourceSans3.variable,
  cormorantGaramond.variable,
  outfit.variable,
].join(" ");
```

- [ ] **Step 2: Wire fonts into layout**

Update `src/app/layout.tsx`:
```tsx
import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Studio 1299 — Consortium Financial",
  description: "Brand and web development proposal for Consortium Financial",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="font-[family-name:var(--font-dm-sans)] bg-[#F5F0EA] text-[#1C1917] antialiased">
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Add Studio 1299 custom properties to globals.css**

Update `src/app/globals.css`:
```css
@import "tailwindcss";

:root {
  /* Studio 1299 palette */
  --s12-cream: #F5F0EA;
  --s12-black: #1C1917;
  --s12-orange: #D94F1E;
  --s12-gray: #78716C;
  --s12-gray-light: #A8A29E;
  --s12-border: #E8E4DF;
}

body {
  overflow-x: hidden;
}
```

- [ ] **Step 4: Verify fonts load**

Update `src/app/page.tsx` temporarily:
```tsx
export default function Home() {
  return (
    <main className="p-12 space-y-4">
      <h1 className="font-[family-name:var(--font-dm-serif)] text-4xl">DM Serif Display</h1>
      <p className="font-[family-name:var(--font-dm-sans)]">DM Sans body text</p>
      <h2 className="font-[family-name:var(--font-lora)] text-3xl">Lora heading</h2>
      <h2 className="font-[family-name:var(--font-merriweather)] text-3xl">Merriweather heading</h2>
      <h2 className="font-[family-name:var(--font-cormorant)] text-3xl">Cormorant Garamond heading</h2>
      <p className="font-[family-name:var(--font-outfit)]">Outfit body text</p>
    </main>
  );
}
```

Run: `npm run dev`, visit `localhost:3000`.
Expected: Each line renders in its correct font family (visually distinct serif/sans pairings).

- [ ] **Step 5: Commit**

```bash
git add src/lib/fonts.ts src/app/layout.tsx src/app/globals.css src/app/page.tsx
git commit -m "feat: configure 8 Google Fonts and Studio 1299 design tokens"
```

---

### Task 3: UI Primitives

**Files:**
- Create: `src/components/ui/Container.tsx`, `src/components/ui/Section.tsx`, `src/components/ui/Card.tsx`, `src/components/ui/ColorSwatch.tsx`, `src/components/ui/TypeSpecimen.tsx`

- [ ] **Step 1: Create Container component**

Create `src/components/ui/Container.tsx`:
```tsx
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-6xl px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
```

- [ ] **Step 2: Create Section component**

Create `src/components/ui/Section.tsx`:
```tsx
export function Section({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <section className={`py-20 lg:py-28 ${className}`} style={style}>
      {children}
    </section>
  );
}
```

- [ ] **Step 3: Create Card component**

Create `src/components/ui/Card.tsx`:
```tsx
export function Card({
  children,
  className = "",
  href,
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
}) {
  const baseClasses =
    "border border-[var(--s12-border)] rounded-sm p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`block ${baseClasses} ${className}`}
      >
        {children}
      </a>
    );
  }

  return <div className={`${baseClasses} ${className}`}>{children}</div>;
}
```

- [ ] **Step 4: Create ColorSwatch component**

Create `src/components/ui/ColorSwatch.tsx`:
```tsx
export function ColorSwatch({
  color,
  name,
  hex,
}: {
  color: string;
  name: string;
  hex: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="w-16 h-16 rounded-full border border-white/10"
        style={{ backgroundColor: color }}
      />
      <span className="text-xs font-medium">{name}</span>
      <span className="text-[10px] font-mono uppercase tracking-wider opacity-60">
        {hex}
      </span>
    </div>
  );
}
```

- [ ] **Step 5: Create TypeSpecimen component**

Create `src/components/ui/TypeSpecimen.tsx`:
```tsx
export function TypeSpecimen({
  headingFont,
  bodyFont,
  headingName,
  bodyName,
  accentColor,
}: {
  headingFont: string;
  bodyFont: string;
  headingName: string;
  bodyName: string;
  accentColor: string;
}) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] mb-2" style={{ color: accentColor }}>
          Heading — {headingName}
        </p>
        <p className={`${headingFont} text-4xl lg:text-5xl`}>
          Your financial team, together.
        </p>
        <p className={`${headingFont} text-2xl mt-2 opacity-70`}>
          Wealth Management & Advisory
        </p>
      </div>
      <div>
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] mb-2" style={{ color: accentColor }}>
          Body — {bodyName}
        </p>
        <p className={`${bodyFont} text-base leading-relaxed opacity-80`}>
          Consortium Financial brings together experienced professionals across wealth management, tax planning, insurance, and estate strategy. We believe financial guidance should be clear, collaborative, and built around your life — not the other way around.
        </p>
      </div>
      <div>
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] mb-2" style={{ color: accentColor }}>
          Pull Quote
        </p>
        <blockquote className={`${headingFont} text-xl italic border-l-2 pl-4 opacity-80`} style={{ borderColor: accentColor }}>
          &ldquo;Someone is sitting in the shade today because someone planted a tree a long time ago.&rdquo;
        </blockquote>
      </div>
    </div>
  );
}
```

- [ ] **Step 6: Verify primitives render**

Update `src/app/page.tsx` temporarily to import and render each component with test data. Visit `localhost:3000`.
Expected: All five primitives render correctly.

- [ ] **Step 7: Commit**

```bash
git add src/components/ui/
git commit -m "feat: add UI primitives (Container, Section, Card, ColorSwatch, TypeSpecimen)"
```

---

### Task 4: Data Files (Content + Brand Configs)

**Files:**
- Create: `src/data/content.ts`, `src/data/brands.tsx`

- [ ] **Step 1: Create content data**

Create `src/data/content.ts`:
```typescript
export const content = {
  hero: {
    headline: "We build brands that earn trust.",
    subtext:
      "Studio 1299 is a brand and web studio. We take companies from zero presence to polished digital identity — strategy, design, and development under one roof.",
  },
  process: [
    {
      step: 1,
      title: "Discovery",
      description: "We learn your business, audience, and goals.",
    },
    {
      step: 2,
      title: "Strategy",
      description: "Brand positioning, competitive landscape, creative direction.",
    },
    {
      step: 3,
      title: "Design",
      description: "Brand identity, web design, visual system.",
    },
    {
      step: 4,
      title: "Build",
      description: "Development, content integration, testing.",
    },
    {
      step: 5,
      title: "Launch",
      description: "Deployment, handoff, ongoing support.",
    },
  ],
  portfolio: [
    {
      name: "Letizia Financial",
      type: "Financial Advisory",
      description: "Full brand identity and animated marketing site for a Vancouver wealth management firm.",
      url: "https://letiziafinancial.netlify.app",
    },
    {
      name: "Rise Hydrogen",
      type: "Defense Technology",
      description: "Brand system and marketing platform for a defense-grade hydrogen power company.",
      url: "https://risehydrogen.netlify.app",
    },
    {
      name: "The Other Guys Painting",
      type: "Trades & Services",
      description: "Brand refresh and responsive website for a growing residential painting company.",
      url: "https://sharesix.netlify.app",
    },
    {
      name: "Proxima Health",
      type: "Health Technology",
      description: "Brand identity and product site for an environmental toxin diagnostics platform.",
      url: "https://proximahealth.netlify.app",
    },
  ],
  transition: {
    text: "Here's what we'd build for you.",
  },
  brandIntro: {
    heading: "Consortium Financial",
    positioning:
      "The name says it all — a consortium is a group working together. Your brand should reflect what makes you different: multiple financial professionals united under one roof, prairie-rooted, and built on referrals. We explored three directions.",
  },
  brandVoice: {
    tone: "Professional but human. Not Bay Street corporate. Prairie-practical. Approachable authority.",
    pillars: [
      {
        title: "Your financial team, together.",
        description:
          "The unified multi-discipline advantage. One firm, every angle covered.",
      },
      {
        title: "Trust through track record.",
        description:
          "You've grown entirely through referrals. That's not a gap in your marketing — it's your strongest proof point.",
      },
      {
        title: "Clarity over complexity.",
        description:
          "Plain-spoken financial guidance. No jargon walls. Clients understand what's happening and why.",
      },
    ],
    sampleHeadline: "Every angle of your financial life. One team.",
    sampleTagline: "Consortium Financial — Together, for you.",
    sampleServiceDescription:
      "Our wealth management team works alongside tax strategists, insurance advisors, and estate planners to build a plan that actually fits your life. No referrals to outside firms. No gaps. Just one team that sees the full picture.",
  },
  whichDirection: {
    text: "These are starting points, not final answers. Let's talk about what feels right.",
  },
  cta: {
    heading: "Ready to start?",
    subtext: "Let's talk about Consortium Financial's brand and web presence.",
    email: "matt@studio1299.com",
  },
};
```

- [ ] **Step 2: Create brand configs with logo components**

Create `src/data/brands.tsx`:
```tsx
import type { FC } from "react";

export interface BrandConfig {
  name: string;
  slug: string;
  background: string;
  colors: {
    primary: string;
    surface: string;
    accent: string;
    secondary: string;
    light: string;
  };
  logo: FC<{ className?: string }>;
  fonts: {
    heading: string;
    body: string;
    headingName: string;
    bodyName: string;
  };
  rationale: string;
}

// Direction A: Prairie Authority — interlocking circles
const PrairieAuthorityLogo: FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className}>
    <circle cx="26" cy="32" r="18" stroke="#C9A84C" strokeWidth="2.5" strokeDasharray="85 28" />
    <circle
      cx="38"
      cy="32"
      r="18"
      stroke="#5BA4B5"
      strokeWidth="2.5"
      strokeDasharray="85 28"
      transform="rotate(180 38 32)"
    />
  </svg>
);

// Direction B: Rooted Growth — CF monogram in frame
const RootedGrowthLogo: FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className}>
    <rect x="12" y="12" width="40" height="40" rx="2" stroke="#B87333" strokeWidth="2" />
    <path d="M24 20L24 44M24 20L40 20M24 32L36 32" stroke="#8FBC8F" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

// Direction C: Modern Institution — three pillars
const ModernInstitutionLogo: FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className}>
    <rect x="16" y="18" width="6" height="30" rx="1" fill="#7B8FA8" />
    <rect x="29" y="18" width="6" height="30" rx="1" fill="#9BAFC4" />
    <rect x="42" y="18" width="6" height="30" rx="1" fill="#7B8FA8" />
    <line x1="12" y1="16" x2="52" y2="16" stroke="#C0C8D4" strokeWidth="2" />
    <line x1="12" y1="50" x2="52" y2="50" stroke="#C0C8D4" strokeWidth="2" />
  </svg>
);

export const brandDirections: BrandConfig[] = [
  {
    name: "Prairie Authority",
    slug: "prairie-authority",
    background: "#0B2830",
    colors: {
      primary: "#0B2830",
      surface: "#0E3A45",
      accent: "#C9A84C",
      secondary: "#5BA4B5",
      light: "#F5F2EB",
    },
    logo: PrairieAuthorityLogo,
    fonts: {
      heading: "font-[family-name:var(--font-lora)]",
      body: "font-[family-name:var(--font-inter)]",
      headingName: "Lora",
      bodyName: "Inter",
    },
    rationale:
      "Distinctive without being trendy. The teal differentiates from standard navy financial branding.",
  },
  {
    name: "Rooted Growth",
    slug: "rooted-growth",
    background: "#1A2F23",
    colors: {
      primary: "#1A2F23",
      surface: "#2D5A42",
      accent: "#B87333",
      secondary: "#8FBC8F",
      light: "#FAF8F5",
    },
    logo: RootedGrowthLogo,
    fonts: {
      heading: "font-[family-name:var(--font-merriweather)]",
      body: "font-[family-name:var(--font-source-sans)]",
      headingName: "Merriweather",
      bodyName: "Source Sans 3",
    },
    rationale:
      "Earthy and grounded. Speaks to long-term wealth building and prairie roots.",
  },
  {
    name: "Modern Institution",
    slug: "modern-institution",
    background: "#1C2433",
    colors: {
      primary: "#1C2433",
      surface: "#2E3D52",
      accent: "#C0C8D4",
      secondary: "#7B8FA8",
      light: "#F8F9FA",
    },
    logo: ModernInstitutionLogo,
    fonts: {
      heading: "font-[family-name:var(--font-cormorant)]",
      body: "font-[family-name:var(--font-outfit)]",
      headingName: "Cormorant Garamond",
      bodyName: "Outfit",
    },
    rationale:
      "Clean and institutional with a modern edge. The most traditional of the three, but still fresh.",
  },
];

export const sharedUISamples = {
  heroHeadline: "Your financial team, together.",
  heroSubtext: "Wealth management, tax strategy, insurance, and estate planning — united under one roof.",
  buttonLabel: "Start the Conversation",
  serviceCard: {
    title: "Wealth Management",
    description:
      "Holistic financial planning that considers every dimension of your wealth — investments, tax efficiency, risk management, and legacy.",
  },
};
```

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 4: Commit**

```bash
git add src/data/
git commit -m "feat: add content data and three brand direction configs"
```

---

### Task 5: Studio 1299 Sections (Hero, Process, Portfolio)

**Files:**
- Create: `src/components/sections/Hero.tsx`, `src/components/sections/Process.tsx`, `src/components/sections/Portfolio.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create Hero section**

Create `src/components/sections/Hero.tsx`:
```tsx
"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

export function Hero({ headline, subtext }: { headline: string; subtext: string }) {
  return (
    <section className="min-h-screen flex flex-col justify-center relative bg-[var(--s12-cream)]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--s12-orange)] mb-6 font-[family-name:var(--font-dm-sans)]">
            Studio 1299
          </p>
          <h1 className="font-[family-name:var(--font-dm-serif)] text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6">
            {headline}
          </h1>
          <p className="text-lg md:text-xl text-[var(--s12-gray)] leading-relaxed max-w-2xl">
            {subtext}
          </p>
        </motion.div>
      </Container>
      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-5 h-8 rounded-full border-2 border-[var(--s12-gray-light)] flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-[var(--s12-gray-light)]" />
        </div>
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 2: Create Process section**

Create `src/components/sections/Process.tsx`:
```tsx
"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export function Process({ steps }: { steps: ProcessStep[] }) {
  return (
    <Section className="bg-[var(--s12-cream)]">
      <Container>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--s12-orange)] mb-4">
          How We Work
        </p>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 lg:gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className="font-[family-name:var(--font-dm-serif)] text-4xl text-[var(--s12-orange)] opacity-30">
                {String(s.step).padStart(2, "0")}
              </span>
              <h3 className="font-[family-name:var(--font-dm-serif)] text-xl mt-2 mb-1">
                {s.title}
              </h3>
              <p className="text-sm text-[var(--s12-gray)] leading-relaxed">
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
```

- [ ] **Step 3: Create Portfolio section**

Create `src/components/sections/Portfolio.tsx`:
```tsx
"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

interface PortfolioItem {
  name: string;
  type: string;
  description: string;
  url: string;
}

export function Portfolio({ items }: { items: PortfolioItem[] }) {
  return (
    <Section className="bg-[var(--s12-cream)]">
      <Container>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--s12-orange)] mb-4">
          Selected Work
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card href={item.url}>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--s12-orange)] mb-2">
                  {item.type}
                </p>
                <h3 className="font-[family-name:var(--font-dm-serif)] text-2xl mb-2">
                  {item.name}
                </h3>
                <p className="text-sm text-[var(--s12-gray)] leading-relaxed mb-3">
                  {item.description}
                </p>
                <span className="text-sm text-[var(--s12-orange)] font-medium">
                  View site &rarr;
                </span>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
```

- [ ] **Step 4: Wire sections into page**

Update `src/app/page.tsx`:
```tsx
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Portfolio } from "@/components/sections/Portfolio";
import { content } from "@/data/content";

export default function Home() {
  return (
    <main>
      <Hero headline={content.hero.headline} subtext={content.hero.subtext} />
      <Process steps={content.process} />
      <Portfolio items={content.portfolio} />
    </main>
  );
}
```

- [ ] **Step 5: Verify in browser**

Run: `npm run dev`, visit `localhost:3000`.
Expected: Hero with headline, scroll indicator, 5 process steps, 4 portfolio cards. Scroll animations trigger on scroll. Cards link to Netlify URLs.

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/Hero.tsx src/components/sections/Process.tsx src/components/sections/Portfolio.tsx src/app/page.tsx
git commit -m "feat: add Hero, Process, and Portfolio sections with scroll animations"
```

---

### Task 6: Transition and Brand Intro

**Files:**
- Create: `src/components/sections/Transition.tsx`, `src/components/sections/BrandIntro.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create Transition section**

Create `src/components/sections/Transition.tsx`:
```tsx
"use client";

import { motion } from "framer-motion";

export function Transition({ text }: { text: string }) {
  return (
    <section
      className="py-32 lg:py-40 flex items-center justify-center"
      style={{
        background: "linear-gradient(180deg, #F5F0EA 0%, #0B2830 100%)",
      }}
    >
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="font-[family-name:var(--font-dm-serif)] text-2xl md:text-3xl text-white/80 text-center px-6"
      >
        {text}
      </motion.p>
    </section>
  );
}
```

- [ ] **Step 2: Create BrandIntro section**

Create `src/components/sections/BrandIntro.tsx`:
```tsx
"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function BrandIntro({
  heading,
  positioning,
}: {
  heading: string;
  positioning: string;
}) {
  return (
    <Section className="bg-[#0B2830]">
      <Container className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#A8A29E] mb-6 font-mono">
            Brand Proposal
          </p>
          <h2 className="font-[family-name:var(--font-dm-serif)] text-4xl md:text-5xl lg:text-6xl text-[#F5F2EB] mb-8">
            {heading}
          </h2>
          <p className="text-lg text-[#A8A29E] leading-relaxed max-w-2xl mx-auto">
            {positioning}
          </p>
        </motion.div>
      </Container>
    </Section>
  );
}
```

- [ ] **Step 3: Wire into page**

Add imports and components to `src/app/page.tsx` after Portfolio:
```tsx
import { Transition } from "@/components/sections/Transition";
import { BrandIntro } from "@/components/sections/BrandIntro";
```
Add after `<Portfolio>`:
```tsx
<Transition text={content.transition.text} />
<BrandIntro heading={content.brandIntro.heading} positioning={content.brandIntro.positioning} />
```

- [ ] **Step 4: Verify in browser**

Expected: Cream-to-dark gradient transition, then dark teal section with "Consortium Financial" heading and positioning text.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/Transition.tsx src/components/sections/BrandIntro.tsx src/app/page.tsx
git commit -m "feat: add gradient transition and Consortium Financial brand intro"
```

---

### Task 7: BrandDirection Component

**Files:**
- Create: `src/components/sections/BrandDirection.tsx`

This is the core reusable component. It renders a full mini design system for one brand direction.

- [ ] **Step 1: Create BrandDirection component**

Create `src/components/sections/BrandDirection.tsx`:
```tsx
"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ColorSwatch } from "@/components/ui/ColorSwatch";
import { TypeSpecimen } from "@/components/ui/TypeSpecimen";
import type { BrandConfig } from "@/data/brands";
import { sharedUISamples } from "@/data/brands";

export function BrandDirection({ brand }: { brand: BrandConfig }) {
  const Logo = brand.logo;
  const colors = brand.colors;

  return (
    <Section style={{ backgroundColor: colors.primary }}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          {/* Direction header */}
          <div className="text-center mb-16">
            <p
              className="text-[10px] uppercase tracking-[0.3em] font-mono mb-6"
              style={{ color: colors.accent }}
            >
              Direction
            </p>
            <Logo className="w-20 h-20 mx-auto mb-6" />
            <h3
              className={`${brand.fonts.heading} text-3xl md:text-4xl mb-2`}
              style={{ color: colors.light }}
            >
              {brand.name}
            </h3>
            <p className="text-sm" style={{ color: colors.secondary }}>
              {brand.rationale}
            </p>
          </div>

          {/* Color palette */}
          <div className="mb-16">
            <p
              className="text-[10px] uppercase tracking-[0.2em] font-mono mb-6"
              style={{ color: colors.accent }}
            >
              Color Palette
            </p>
            <div className="flex flex-wrap gap-8 justify-center md:justify-start" style={{ color: colors.light }}>
              <ColorSwatch color={colors.primary} name="Primary" hex={colors.primary} />
              <ColorSwatch color={colors.surface} name="Surface" hex={colors.surface} />
              <ColorSwatch color={colors.accent} name="Accent" hex={colors.accent} />
              <ColorSwatch color={colors.secondary} name="Secondary" hex={colors.secondary} />
              <ColorSwatch color={colors.light} name="Light" hex={colors.light} />
            </div>
          </div>

          {/* Typography */}
          <div className="mb-16" style={{ color: colors.light }}>
            <p
              className="text-[10px] uppercase tracking-[0.2em] font-mono mb-6"
              style={{ color: colors.accent }}
            >
              Typography
            </p>
            <TypeSpecimen
              headingFont={brand.fonts.heading}
              bodyFont={brand.fonts.body}
              headingName={brand.fonts.headingName}
              bodyName={brand.fonts.bodyName}
              accentColor={colors.accent}
            />
          </div>

          {/* UI Samples */}
          <div>
            <p
              className="text-[10px] uppercase tracking-[0.2em] font-mono mb-6"
              style={{ color: colors.accent }}
            >
              UI Samples
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Sample hero mockup */}
              <div
                className="rounded-sm p-8 border"
                style={{
                  backgroundColor: colors.surface,
                  borderColor: `${colors.accent}20`,
                }}
              >
                <p className="text-[9px] uppercase tracking-[0.2em] font-mono mb-4 opacity-50" style={{ color: colors.light }}>
                  Sample Hero
                </p>
                <h4
                  className={`${brand.fonts.heading} text-2xl mb-3`}
                  style={{ color: colors.light }}
                >
                  {sharedUISamples.heroHeadline}
                </h4>
                <p
                  className={`${brand.fonts.body} text-sm mb-4`}
                  style={{ color: colors.secondary }}
                >
                  {sharedUISamples.heroSubtext}
                </p>
                <button
                  className={`${brand.fonts.body} text-sm px-6 py-2.5 rounded-sm font-medium transition-opacity hover:opacity-90`}
                  style={{
                    backgroundColor: colors.accent,
                    color: colors.primary,
                  }}
                >
                  {sharedUISamples.buttonLabel}
                </button>
              </div>

              {/* Sample service card */}
              <div
                className="rounded-sm p-8 border"
                style={{
                  backgroundColor: colors.surface,
                  borderColor: `${colors.accent}20`,
                }}
              >
                <p className="text-[9px] uppercase tracking-[0.2em] font-mono mb-4 opacity-50" style={{ color: colors.light }}>
                  Sample Service Card
                </p>
                <h4
                  className={`${brand.fonts.heading} text-xl mb-3`}
                  style={{ color: colors.light }}
                >
                  {sharedUISamples.serviceCard.title}
                </h4>
                <p
                  className={`${brand.fonts.body} text-sm leading-relaxed`}
                  style={{ color: colors.secondary }}
                >
                  {sharedUISamples.serviceCard.description}
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="mt-16 border-t" style={{ borderColor: `${colors.accent}15` }} />
        </motion.div>
      </Container>
    </Section>
  );
}
```

- [ ] **Step 2: Wire all three directions into page**

Add to `src/app/page.tsx`:
```tsx
import { BrandDirection } from "@/components/sections/BrandDirection";
import { brandDirections } from "@/data/brands";
```
Add after `<BrandIntro>`:
```tsx
{brandDirections.map((brand) => (
  <BrandDirection key={brand.slug} brand={brand} />
))}
```

- [ ] **Step 3: Verify in browser**

Expected: Three full brand direction sections, each with unique palette, logo, typography specimens, and UI samples. Colors and fonts are visually distinct across all three.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/BrandDirection.tsx src/app/page.tsx
git commit -m "feat: add reusable BrandDirection component with three directions"
```

---

### Task 8: Brand Voice, WhichDirection, and CTA

**Files:**
- Create: `src/components/sections/BrandVoice.tsx`, `src/components/sections/WhichDirection.tsx`, `src/components/sections/CTA.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create BrandVoice section**

Create `src/components/sections/BrandVoice.tsx`:
```tsx
"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

interface BrandVoiceProps {
  tone: string;
  pillars: { title: string; description: string }[];
  sampleHeadline: string;
  sampleTagline: string;
  sampleServiceDescription: string;
}

export function BrandVoice({
  tone,
  pillars,
  sampleHeadline,
  sampleTagline,
  sampleServiceDescription,
}: BrandVoiceProps) {
  return (
    <Section className="bg-[#111318]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#A8A29E] font-mono mb-4">
            Brand Voice
          </p>
          <p className="text-lg text-[#A8A29E] mb-12 max-w-2xl">{tone}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {pillars.map((p, i) => (
              <div key={i}>
                <h4 className="font-[family-name:var(--font-dm-serif)] text-xl text-[#E8E4DF] mb-2">
                  {p.title}
                </h4>
                <p className="text-sm text-[#78716C] leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-12">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#A8A29E] font-mono mb-6">
              Sample Copy
            </p>
            <div className="space-y-6 max-w-2xl">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#78716C] mb-1">Headline</p>
                <p className="font-[family-name:var(--font-dm-serif)] text-2xl text-[#E8E4DF]">
                  {sampleHeadline}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#78716C] mb-1">Tagline</p>
                <p className="text-lg text-[#A8A29E] italic">{sampleTagline}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#78716C] mb-1">
                  Service Description
                </p>
                <p className="text-sm text-[#A8A29E] leading-relaxed">
                  {sampleServiceDescription}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
```

- [ ] **Step 2: Create WhichDirection section**

Create `src/components/sections/WhichDirection.tsx`:
```tsx
"use client";

import { motion } from "framer-motion";

export function WhichDirection({ text }: { text: string }) {
  return (
    <section
      className="py-32 lg:py-40 flex items-center justify-center"
      style={{
        background: "linear-gradient(180deg, #111318 0%, #F5F0EA 100%)",
      }}
    >
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="font-[family-name:var(--font-dm-serif)] text-2xl md:text-3xl text-[#A8A29E] text-center px-6 max-w-xl"
      >
        {text}
      </motion.p>
    </section>
  );
}
```

- [ ] **Step 3: Create CTA section**

Create `src/components/sections/CTA.tsx`:
```tsx
"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function CTA({
  heading,
  subtext,
  email,
}: {
  heading: string;
  subtext: string;
  email: string;
}) {
  return (
    <Section className="bg-[var(--s12-cream)]">
      <Container className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-[family-name:var(--font-dm-serif)] text-4xl md:text-5xl mb-4">
            {heading}
          </h2>
          <p className="text-lg text-[var(--s12-gray)] mb-8 max-w-lg mx-auto">
            {subtext}
          </p>
          <a
            href={`mailto:${email}`}
            className="inline-block bg-[var(--s12-orange)] text-white px-8 py-3 text-sm uppercase tracking-[0.15em] font-medium rounded-sm transition-opacity hover:opacity-90"
          >
            Get in Touch
          </a>
          <p className="mt-12 text-[11px] uppercase tracking-[0.2em] text-[var(--s12-gray-light)]">
            Studio 1299
          </p>
        </motion.div>
      </Container>
    </Section>
  );
}
```

- [ ] **Step 4: Wire all remaining sections into page**

Final `src/app/page.tsx`:
```tsx
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Portfolio } from "@/components/sections/Portfolio";
import { Transition } from "@/components/sections/Transition";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { BrandDirection } from "@/components/sections/BrandDirection";
import { BrandVoice } from "@/components/sections/BrandVoice";
import { WhichDirection } from "@/components/sections/WhichDirection";
import { CTA } from "@/components/sections/CTA";
import { content } from "@/data/content";
import { brandDirections } from "@/data/brands";

export default function Home() {
  return (
    <main>
      <Hero headline={content.hero.headline} subtext={content.hero.subtext} />
      <Process steps={content.process} />
      <Portfolio items={content.portfolio} />
      <Transition text={content.transition.text} />
      <BrandIntro
        heading={content.brandIntro.heading}
        positioning={content.brandIntro.positioning}
      />
      {brandDirections.map((brand) => (
        <BrandDirection key={brand.slug} brand={brand} />
      ))}
      <BrandVoice
        tone={content.brandVoice.tone}
        pillars={content.brandVoice.pillars}
        sampleHeadline={content.brandVoice.sampleHeadline}
        sampleTagline={content.brandVoice.sampleTagline}
        sampleServiceDescription={content.brandVoice.sampleServiceDescription}
      />
      <WhichDirection text={content.whichDirection.text} />
      <CTA
        heading={content.cta.heading}
        subtext={content.cta.subtext}
        email={content.cta.email}
      />
    </main>
  );
}
```

- [ ] **Step 5: Verify full page in browser**

Run: `npm run dev`, visit `localhost:3000`.
Expected: Full 11-section page scrolls smoothly. Studio 1299 cream sections, gradient transition, three brand directions each with distinct palettes/logos/type, brand voice section, reverse gradient, and CTA.

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/BrandVoice.tsx src/components/sections/WhichDirection.tsx src/components/sections/CTA.tsx src/app/page.tsx
git commit -m "feat: add BrandVoice, WhichDirection, and CTA sections — page complete"
```

---

### Task 9: Responsive Polish and Build Verification

**Files:**
- Potentially modify: any component that needs responsive adjustments

- [ ] **Step 1: Test responsive breakpoints**

Open browser DevTools, test at:
- 375px (iPhone SE)
- 768px (tablet)
- 1024px (small desktop)
- 1440px (full desktop)

Check: process steps stack on mobile, portfolio cards stack, brand UI samples stack, typography is readable at all sizes.

- [ ] **Step 2: Fix any responsive issues found**

Apply Tailwind responsive fixes as needed.

- [ ] **Step 3: Run production build**

```bash
npm run build
```

Expected: Build succeeds with no errors.

- [ ] **Step 4: Test production build locally**

```bash
npm run start
```

Visit `localhost:3000`. Expected: Same as dev, but faster. No hydration errors in console.

- [ ] **Step 5: Commit any fixes**

```bash
git add -A
git commit -m "fix: responsive polish and production build verification"
```

(Skip this commit if no changes were needed.)

---

### Task 10: Netlify Deployment Config

**Files:**
- Create: `netlify.toml`

- [ ] **Step 1: Create Netlify config**

Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

- [ ] **Step 2: Install Netlify plugin**

```bash
npm install -D @netlify/plugin-nextjs
```

- [ ] **Step 3: Verify build still passes**

```bash
npm run build
```

Expected: Build succeeds.

- [ ] **Step 4: Commit**

```bash
git add netlify.toml package.json package-lock.json
git commit -m "chore: add Netlify deployment config"
```
