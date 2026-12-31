import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Statement from "@/components/Statement";
import Tableball from "@/components/Tableball";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Statement />
        <Experience />
        <Skills />
        <Tableball />
      </main>
      <Footer />
    </>
  );
}
