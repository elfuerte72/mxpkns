import { NightSky } from "@/components/site/NightSky";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Manifesto } from "@/components/site/Manifesto";
import { CinematicLine } from "@/components/site/CinematicLine";
import { FeaturedProjects } from "@/components/site/FeaturedProjects";
import { Services } from "@/components/site/Services";
import { Contact } from "@/components/site/Contact";

export default function Home() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0">
        <NightSky />
      </div>

      <main className="relative z-10">
        <Nav />
        <Hero />
        <Manifesto />
        <CinematicLine />
        <FeaturedProjects />
        <Services />
        <Contact />
      </main>
    </>
  );
}
