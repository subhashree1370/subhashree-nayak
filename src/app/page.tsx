import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Expertise from "@/components/Expertise";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen pt-16">
      <Header />
      <Hero />
      <Expertise />
      <TechStack />
      <Projects />
      <Contact />
    </div>
  );
}
