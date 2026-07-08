import Header from "./components/Header";
import Hero from "./components/Hero";
import Clients from "./components/Clients";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useEffect } from "react";

export default function App() {
   useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);
  return (
    <main className="min-h-screen bg-[#f7f3ec] text-[#141414]">
      <Header />
      <Hero />
      <Clients />
      <Projects />
      <Skills />
      <Services />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
}