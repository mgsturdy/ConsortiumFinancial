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
    <path d="M22 20L22 44M22 20L32 20M22 32L30 32" stroke="#8FBC8F" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M36 20L36 44M36 20L46 20M36 32L44 32" stroke="#8FBC8F" strokeWidth="2.5" strokeLinecap="round" />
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
