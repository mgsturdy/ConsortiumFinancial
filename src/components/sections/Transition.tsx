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
