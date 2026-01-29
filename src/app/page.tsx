import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhySolarEnergy from "@/components/WhySolarEnergy";
import Projects from "@/components/Projects";
import Sustainability from "@/components/Sustainability";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="w-full bg-white">
      <Hero />
      <About />
      <Services />
      <WhySolarEnergy />
      <Projects />
      <Sustainability />
      <Contact />
    </main>
  );
}
