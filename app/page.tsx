import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-cyber-dark text-slate-100 flex flex-col antialiased selection:bg-cyber-cyan/30 selection:text-white">
      {/* Subtle CRT flicker scanning overlay */}
      <div className="absolute inset-0 pointer-events-none z-50 scanlines opacity-[0.04]" />
      
      {/* Navigation header */}
      <Navbar />

      {/* Main page layout */}
      <main className="flex-grow flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* Footer system status */}
      <Footer />
    </div>
  );
}
