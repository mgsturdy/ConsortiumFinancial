"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

interface PortfolioItem {
  name: string;
  type: string;
  description: string;
  url: string;
  password?: string;
}

export function Portfolio({ items }: { items: PortfolioItem[] }) {
  return (
    <Section className="bg-[var(--s12-cream)]">
      <Container>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--s12-orange)] mb-4">
          Selected Work
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card href={item.url}>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--s12-orange)] mb-2">
                  {item.type}
                </p>
                <h3 className="font-[family-name:var(--font-dm-serif)] text-2xl mb-2">
                  {item.name}
                </h3>
                <p className="text-sm text-[var(--s12-gray)] leading-relaxed mb-3">
                  {item.description}
                </p>
                {item.password && (
                  <p className="text-[10px] font-mono text-[var(--s12-gray-light)] mb-3">
                    Password: <span className="text-[var(--s12-black)]">{item.password}</span>
                  </p>
                )}
                <span className="text-sm text-[var(--s12-orange)] font-medium">
                  View site &rarr;
                </span>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
