import { About } from "@/components/about";
import { Achievements } from "@/components/achievements";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { MotionProvider } from "@/components/motion-provider";
import { Nav } from "@/components/nav";
import { Atmosphere, ScrollProgress } from "@/components/primitives";
import { Process } from "@/components/process";
import { Skills } from "@/components/skills";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <MotionProvider>
      <ScrollProgress />
      <Atmosphere />
      <Nav />
      <main className="relative">
        <Hero />
        <Marquee />
        <About />
        <Process />
        <Work />
        <Achievements />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
