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
