import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Portfolio } from "@/components/sections/Portfolio";
import { Transition } from "@/components/sections/Transition";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { BrandDirections } from "@/components/sections/BrandDirections";
import { content } from "@/data/content";

export default function Home() {
  return (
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
    </main>
  );
}
