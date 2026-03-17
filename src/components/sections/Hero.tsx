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
          <h1 className="font-[family-name:var(--font-dm-serif)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6">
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
