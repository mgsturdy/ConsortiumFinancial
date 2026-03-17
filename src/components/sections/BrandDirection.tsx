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
