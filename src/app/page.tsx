import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Portfolio } from "@/components/sections/Portfolio";
import { content } from "@/data/content";

export default function Home() {
  return (
    <main>
      <Hero headline={content.hero.headline} subtext={content.hero.subtext} />
      <Process steps={content.process} />
      <Portfolio items={content.portfolio} />
    </main>
  );
}
