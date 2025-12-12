import { useRef } from "react";

import Navbar from "../components/navbar";
import Hero from "../components/hero";
import Pillars from "../components/Pillars";
import Schedule from "../components/schedule";
import Project_showcase from "../components/project_showcase";
import Testimoni from "../components/testimoni";
import Footer from "../components/footer";

export default function Home() {
  // REF UNTUK SETIAP SECTION
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const programRef = useRef(null);
  const projectRef = useRef(null);
  const testimonialsRef = useRef(null);
  const contactRef = useRef(null);

  // FUNGSI SCROLL
  const scrollTo = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* NAVBAR KIRIM EVENT */}
      <Navbar
        onHome={() => scrollTo(homeRef)}
        onAbout={() => scrollTo(aboutRef)}
        onProgram={() => scrollTo(programRef)}
        onProject={() => scrollTo(projectRef)}
        onTestimonials={() => scrollTo(testimonialsRef)}
        onContact={() => scrollTo(contactRef)}
      />

      {/* SECTION: Hero → Home */}
      <div ref={homeRef}>
        <Hero />
      </div>

      {/* SECTION: About → Pillars */}
      <div ref={aboutRef}>
        <Pillars />
      </div>

      {/* SECTION: Program → Schedule */}
      <div ref={programRef}>
        <Schedule />
      </div>

      {/* SECTION: Project */}
      <div ref={projectRef}>
        <Project_showcase />
      </div>

      {/* SECTION: Testimonials */}
      <div ref={testimonialsRef}>
        <Testimoni />
      </div>

      {/* SECTION: Footer */}
      <div ref={contactRef}>
        <Footer />
      </div>

    </>
  );
}
