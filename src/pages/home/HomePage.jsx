
import Header from "../../components/home/Header";
import Hero from "../../components/home/Hero";
import Footer from "../../components/home/Footer";
import { ServicesSection, RoadmapSection, FeaturedProviders, WhySection } from "../../components/home/Sections";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <RoadmapSection />
        <FeaturedProviders />
        <WhySection />
        <section className="final-cta">
          <div className="container final-cta-inner">
            <div>
              <span className="section-topline">READY WHEN YOU ARE</span>
              <h2>Let's make life a little <span className="gold">easier.</span></h2>
              <p>Find the right professional for your next task.</p>
            </div>
            <a href="/customer/discover" className="btn btn-primary">Find a service →</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
