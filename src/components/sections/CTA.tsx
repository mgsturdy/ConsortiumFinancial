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
