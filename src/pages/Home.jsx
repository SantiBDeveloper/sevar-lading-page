import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "../layout/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Industries from "../components/Industries";
import ProjectsCarousel from "../components/ProjectsCarousel";
import Process from "../components/Process";
import About from "../components/About";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export default function Home() {
  // Shared so a service card can preselect itself in the contact form
  const [selectedService, setSelectedService] = useState("");

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Services onRequestQuote={setSelectedService} />
        <Industries />
        <ProjectsCarousel />
        <Process />
        <About />
        <CTASection service={selectedService} onServiceChange={setSelectedService} />
      </main>
      <Footer />
    </MotionConfig>
  );
}
