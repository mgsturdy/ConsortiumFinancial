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
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-6 lg:gap-8">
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
