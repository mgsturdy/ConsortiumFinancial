"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

interface BrandVoiceProps {
  tone: string;
  pillars: { title: string; description: string }[];
  sampleHeadline: string;
  sampleTagline: string;
  sampleServiceDescription: string;
}

export function BrandVoice({
  tone,
  pillars,
  sampleHeadline,
  sampleTagline,
  sampleServiceDescription,
}: BrandVoiceProps) {
  return (
    <Section className="bg-[#111318]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#A8A29E] font-mono mb-4">
            Brand Voice
          </p>
          <p className="text-lg text-[#A8A29E] mb-12 max-w-2xl">{tone}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {pillars.map((p, i) => (
              <div key={i}>
                <h4 className="font-[family-name:var(--font-dm-serif)] text-xl text-[#E8E4DF] mb-2">
                  {p.title}
                </h4>
                <p className="text-sm text-[#78716C] leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-12">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#A8A29E] font-mono mb-6">
              Sample Copy
            </p>
            <div className="space-y-6 max-w-2xl">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#78716C] mb-1">Headline</p>
                <p className="font-[family-name:var(--font-dm-serif)] text-2xl text-[#E8E4DF]">
                  {sampleHeadline}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#78716C] mb-1">Tagline</p>
                <p className="text-lg text-[#A8A29E] italic">{sampleTagline}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#78716C] mb-1">
                  Service Description
                </p>
                <p className="text-sm text-[#A8A29E] leading-relaxed">
                  {sampleServiceDescription}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
