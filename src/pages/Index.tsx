import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => (
  <MotionConfig reducedMotion="user">
    <Navbar />
    <main>
      <Hero />
      <Research />
      <Projects />
      <Experience />
      <Contact />
    </main>
    <Footer />
  </MotionConfig>
);

export default Index;
