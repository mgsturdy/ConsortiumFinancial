import { PasswordGate } from "@/components/PasswordGate";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Portfolio } from "@/components/sections/Portfolio";
import { Transition } from "@/components/sections/Transition";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { BrandDirections } from "@/components/sections/BrandDirections";
import { BrandVoice } from "@/components/sections/BrandVoice";
import { WhichDirection } from "@/components/sections/WhichDirection";
import { CTA } from "@/components/sections/CTA";
import { content } from "@/data/content";

export default function Home() {
  return (
    <PasswordGate>
    <main>
      <Hero headline={content.hero.headline} subtext={content.hero.subtext} />
      <Process steps={content.process} />
      <Portfolio items={content.portfolio} />
      <Transition text={content.transition.text} />
      <BrandIntro
        heading={content.brandIntro.heading}
        positioning={content.brandIntro.positioning}
      />
      <BrandDirections />
      <BrandVoice
        tone={content.brandVoice.tone}
        pillars={content.brandVoice.pillars}
        sampleHeadline={content.brandVoice.sampleHeadline}
        sampleTagline={content.brandVoice.sampleTagline}
        sampleServiceDescription={content.brandVoice.sampleServiceDescription}
      />
      <WhichDirection text={content.whichDirection.text} />
      <CTA
        heading={content.cta.heading}
        subtext={content.cta.subtext}
        email={content.cta.email}
      />
    </main>
    </PasswordGate>
  );
}
