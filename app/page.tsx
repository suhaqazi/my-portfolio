import { Navbar } from "@/app/components/Navbar";
import { Hero } from "@/app/components/Hero";
import { Projects } from "@/app/components/Projects";
import { About } from "@/app/components/About";
import { Experience } from "@/app/components/Experience";
import { Contact } from "@/app/components/Contact";
import { Footer } from "@/app/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Projects />
      <Experience />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
