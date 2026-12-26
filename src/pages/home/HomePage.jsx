import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "motion/react";
import Header from "../../components/home/Header";
import Hero from "../../components/home/Hero";
import Footer from "../../components/home/Footer";
import CinematicIntro from "../../components/home/CinematicIntro";
import {
  TrustMarquee, AboutStorySection, ServicesSection, RoadmapSection, FeaturedProviders,
  WhySection, BenefitsAndTrustSection, TestimonialsAndFaqSection, ContactHubSection
} from "../../components/home/Sections";

export default function HomePage() {
  const [replayIntro, setReplayIntro] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  return (
    <>
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
      <CinematicIntro forceShow={replayIntro} onDone={() => setReplayIntro(false)} />
      <Header />
      <main>
        <Hero onReplayIntro={() => setReplayIntro(true)} />
        <TrustMarquee />
        <AboutStorySection />
        <ServicesSection />
        <RoadmapSection />
        <FeaturedProviders />
        <WhySection />
        <BenefitsAndTrustSection />
        <TestimonialsAndFaqSection />
        <ContactHubSection />
        <section className="final-cta">
          <div className="container final-cta-inner">
            <div>
              <span className="section-topline">READY WHEN YOU ARE</span>
              <h2>Let's make life a little <span className="gold">easier.</span></h2>
              <p>Find the right verified professional for your next task, or join as a service provider.</p>
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link to="/register" className="btn btn-primary">Create free account →</Link>
              <Link to="/login" className="btn btn-outline">Sign in</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
