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
