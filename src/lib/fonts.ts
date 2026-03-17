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
