# Consortium Financial — Studio 1299 Pitch Landing Page

## Purpose

A single-page pitch site that Studio 1299 sends to prospective client Andrew Weir (Consortium Financial, Winnipeg). The page sells Studio 1299's process and portfolio, then transitions into a sample brand package for Consortium Financial showing three creative directions. The aesthetic shift from Studio 1299's warm palette into Consortium Financial's proposed brand is itself a selling tool.

## Target Audience

Andrew Weir, MBA. Runs a multi-discipline financial firm in Winnipeg (multiple professionals under one roof). No existing web presence. Growth has been 100% referral. Looking for branding and web development.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Fonts:** Google Fonts (DM Serif Display, DM Sans, Lora, Inter, Merriweather, Source Sans 3, Cormorant Garamond, Outfit)
- **Animation:** Framer Motion for scroll reveals and transitions
- **Deployment:** Netlify

## Page Structure

Single scrolling page. Studio 1299 aesthetic (sections 1-3), a visual transition (section 4), Consortium Financial brand zone (sections 5-10), and a closing CTA (section 11).

### Section 1: Hero

- **Aesthetic:** Studio 1299 — cream background (#F5F0EA), warm black text (#1C1917), orange accent (#D94F1E)
- **Typography:** DM Serif Display for headline, DM Sans for body
- **Content:**
  - Studio 1299 logo/wordmark
  - Headline (e.g., "We build brands that earn trust.")
  - One-liner subtext about end-to-end branding and web development
  - Subtle scroll indicator animation

### Section 2: How We Work

- **Aesthetic:** Studio 1299
- **Layout:** 5-step horizontal flow (stacks vertically on mobile)
- **Steps:**
  1. **Discovery** — We learn your business, audience, and goals
  2. **Strategy** — Brand positioning, competitive landscape, creative direction
  3. **Design** — Brand identity, web design, visual system
  4. **Build** — Development, content integration, testing
  5. **Launch** — Deployment, handoff, ongoing support
- **Visual treatment:** Numbered steps with short descriptions. Clean, minimal. Step numbers in DM Serif Display, descriptions in DM Sans.

### Section 3: Selected Work

- **Aesthetic:** Studio 1299
- **Layout:** 2x2 card grid (stacks to single column on mobile)
- **Portfolio pieces:**

| Project | Type Label | URL |
|---------|-----------|-----|
| Letizia Financial | Financial Advisory | letiziafinancial.netlify.app |
| Rise Hydrogen | Defense Technology | risehydrogen.netlify.app |
| The Other Guys Painting | Trades & Services | sharesix.netlify.app |
| Proxima Health | Health Technology | proximahealth.netlify.app |

- **Card content:** Project name, type label, brief one-liner, "View site" link
- **Visual treatment:** Cards with subtle border, hover state lifts card slightly. No screenshots (keeps it clean, links do the talking).

### Section 4: Transition

- **Visual:** Gradient element that shifts from Studio 1299 cream (#F5F0EA) to dark (#0B2830 or similar)
- **Optional text:** A single line like "Here's what we'd build for you." centered in the transition zone
- **Purpose:** Clear visual break signaling the shift from "about us" to "about your brand"

### Section 5: Consortium Financial Intro

- **Aesthetic:** Dark background, neutral typography
- **Content:**
  - "Consortium Financial" displayed prominently
  - Brief positioning statement: the name "consortium" means a group working together — the brand should reflect multiple professionals united under one roof, prairie-rooted, approachable but authoritative
  - "We explored three directions."

### Section 6: Direction A — Prairie Authority

- **Background:** Deep teal (#0B2830)
- **Color palette:**
  - Primary: #0B2830 (deep teal)
  - Surface: #0E3A45 (lighter teal)
  - Accent: #C9A84C (warm gold)
  - Secondary: #5BA4B5 (sky teal)
  - Light: #F5F2EB (warm cream)
- **Logo:** Interlocking circles representing professionals united. SVG inline.
- **Typography:**
  - Headlines: Lora (serif)
  - Body/UI: Inter (sans-serif)
  - Specimens showing heading hierarchy, body text, and a pull quote
- **UI samples:**
  - Primary button (gold on teal)
  - A sample card component (e.g., a "service card" for wealth management)
  - A mini hero mockup showing headline + CTA in this brand
- **Rationale line:** "Distinctive without being trendy. The teal differentiates from standard navy financial branding."

### Section 7: Direction B — Rooted Growth

- **Background:** Forest green (#1A2F23)
- **Color palette:**
  - Primary: #1A2F23 (forest green)
  - Surface: #2D5A42 (mid green)
  - Accent: #B87333 (copper)
  - Secondary: #8FBC8F (sage)
  - Light: #FAF8F5 (warm white)
- **Logo:** CF monogram inside a squared frame. Clean, structured. SVG inline.
- **Typography:**
  - Headlines: Merriweather (serif)
  - Body/UI: Source Sans 3 (sans-serif)
  - Specimens showing heading hierarchy, body text, and a pull quote
- **UI samples:** Same structure as Direction A but in this palette/type
- **Rationale line:** "Earthy and grounded. Speaks to long-term wealth building and prairie roots."

### Section 8: Direction C — Modern Institution

- **Background:** Slate blue (#1C2433)
- **Color palette:**
  - Primary: #1C2433 (slate blue)
  - Surface: #2E3D52 (mid slate)
  - Accent: #C0C8D4 (silver)
  - Secondary: #7B8FA8 (steel blue)
  - Light: #F8F9FA (cool white)
- **Logo:** Three pillars with connecting top/bottom lines. Represents multiple professionals under one roof. SVG inline.
- **Typography:**
  - Headlines: Cormorant Garamond (serif)
  - Body/UI: Outfit (sans-serif)
  - Specimens showing heading hierarchy, body text, and a pull quote
- **UI samples:** Same structure as Direction A but in this palette/type
- **Rationale line:** "Clean and institutional with a modern edge. The most traditional of the three, but still fresh."

### Section 9: Brand Voice (Shared)

- **Aesthetic:** Neutral dark background
- **Content:**
  - **Tone:** Professional but human. Not Bay Street corporate. Prairie-practical. Approachable authority.
  - **Messaging pillars:**
    - "Your financial team, together" — the unified multi-discipline advantage
    - Trust through track record — referral-built credibility as an asset
    - Clarity over complexity — plain-spoken financial guidance
  - **Sample copy snippets:** A headline, a tagline, a service description written in the proposed voice

### Section 10: Which Direction Resonates?

- **Aesthetic:** Reverse gradient from dark back to cream (#F5F0EA), mirroring Section 4
- **Content:** "These are starting points, not final answers. Let's talk about what feels right." Soft, non-pushy.

### Section 11: CTA

- **Aesthetic:** Studio 1299 (cream/warm)
- **Content:**
  - "Ready to start?"
  - Contact info / email link
  - Studio 1299 branding

## Responsive Behavior

- **Desktop (1024px+):** Full layouts, 2x2 portfolio grid, horizontal process steps, side-by-side UI samples in brand sections
- **Tablet (768px-1024px):** 2-column grids collapse to stacked where needed, process steps remain horizontal
- **Mobile (<768px):** Single column throughout, process steps stack vertically, brand UI samples stack

## File Structure

```
src/
  app/
    page.tsx              # Main page component
    layout.tsx            # Root layout with fonts
    globals.css           # Tailwind config + custom properties
  components/
    sections/
      Hero.tsx
      Process.tsx
      Portfolio.tsx
      Transition.tsx
      BrandIntro.tsx
      BrandDirection.tsx  # Reusable — takes palette/logo/type config as props
      BrandVoice.tsx
      WhichDirection.tsx
      CTA.tsx
    ui/
      Container.tsx
      Section.tsx
      Button.tsx
      Card.tsx
      Badge.tsx
      ColorSwatch.tsx
      TypeSpecimen.tsx
  data/
    content.ts            # All copy centralized
    brands.ts             # Three brand direction configs (colors, fonts, logos)
  lib/
    fonts.ts              # Google Fonts configuration
```

## BrandDirection Props Contract

```typescript
interface BrandConfig {
  name: string;                // "Prairie Authority"
  slug: string;                // "prairie-authority"
  background: string;          // Primary bg hex
  colors: {
    primary: string;
    surface: string;
    accent: string;
    secondary: string;
    light: string;
  };
  logo: React.FC<{ className?: string }>;  // SVG component
  fonts: {
    heading: string;           // Tailwind class from next/font variable
    body: string;              // Tailwind class from next/font variable
  };
  rationale: string;
}
```

The logo SVGs are created inline during implementation as React components (one per direction). Each is a simple geometric mark, not a production logo. Dimensions: 64x64 viewBox, rendered at various sizes via className.

UI sample content (service card text, hero headline, button labels) is shared across all three directions to keep the comparison clean. Only palette, typography, and logo change. Sample content lives in `data/brands.ts` alongside the config.

## Font Loading Strategy

All 8 font families are loaded via `next/font/google` in `lib/fonts.ts` and exported as CSS variable classes. Each is applied to the root layout via className. Direction-specific fonts are applied within `BrandDirection.tsx` using the CSS variable (e.g., `font-[family-name:var(--font-lora)]`). This keeps font loading centralized and avoids layout shift.

## Copy Strategy

Final copy will be written during implementation in `data/content.ts`. The spec provides the intent and tone for each section. Key copy to write:
- Hero headline and subtext
- Process step descriptions (provided above)
- Portfolio one-liners for each project
- Brand positioning statement for CF intro
- Brand voice sample snippets (one headline, one tagline, one service description)
- Section transition lines

## Out of Scope

- No contact form (email link is sufficient for a pitch page)
- No CMS (static content, single-purpose page)
- No analytics (can add later if needed)
- No password protection
- No blog or dynamic content
