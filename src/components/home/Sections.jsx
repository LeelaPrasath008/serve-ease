
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Sparkles, Wrench, Zap, Paintbrush, Refrigerator, Trees,
  ArrowRight, Search, CalendarCheck, BadgeCheck, Star
} from "lucide-react";
import Reveal from "../common/Reveal";
import ProviderCard from "../common/ProviderCard";
import { categories, providers } from "../../data/providers";

const icons = { Sparkles, Wrench, Zap, Paintbrush, Refrigerator, Trees };

export function ServicesSection() {
  return (
    <section className="section" id="services">
      <div className="container">
        <Reveal>
          <div className="section-topline">WHAT CAN WE HELP WITH?</div>
          <div className="section-heading-row">
            <h2 className="section-heading">Everything your home needs.<br /><span className="gold">All in one place.</span></h2>
            <Link to="/customer/discover" className="text-link">Explore all services <ArrowRight size={17} /></Link>
          </div>
        </Reveal>

        <div className="category-grid">
          {categories.map((category, index) => {
            const Icon = icons[category.icon];
            return (
              <Reveal key={category.id} delay={index * .07}>
                <Link to={`/customer/discover?category=${category.id}`} className="category-card panel interactive-card">
                  <span className="category-icon"><Icon size={25} /></span>
                  <h3>{category.name}</h3>
                  <p className="muted">{category.description}</p>
                  <span className="category-arrow"><ArrowRight size={19} /></span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function RoadmapSection() {
  const steps = [
    ["01", "Discover", "Explore services and find professionals near you."],
    ["02", "Compare", "Review profiles, prices and customer feedback."],
    ["03", "Book", "Choose a date and request your appointment."],
    ["04", "Relax", "Track your booking and get the job done."]
  ];

  return (
    <section className="section roadmap-section" id="how-it-works">
      <div className="container">
        <Reveal>
          <div className="section-topline">SIMPLE FROM START TO FINISH</div>
          <h2 className="section-heading">A better way to get things <span className="gold">done.</span></h2>
          <p className="muted section-intro">Four simple steps. One seamless experience.</p>
        </Reveal>

        <div className="roadmap">
          <svg className="roadmap-svg" viewBox="0 0 1000 380" preserveAspectRatio="none">
            <path d="M 60 100 C 230 5, 380 5, 500 100 S 780 195, 940 100" className="roadmap-base" />
            <path d="M 60 100 C 230 5, 380 5, 500 100 S 780 195, 940 100" className="roadmap-active" />
          </svg>
          <div className="roadmap-steps">
            {steps.map(([number, title, description], index) => (
              <Reveal key={number} delay={index * .16} className={`roadmap-step step-${index + 1}`}>
                <span className="roadmap-number">{number}</span>
                <div className="roadmap-card panel">
                  <small>STEP {number}</small>
                  <h3>{title}</h3>
                  <p className="muted">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturedProviders() {
  return (
    <section className="section" id="providers">
      <div className="container">
        <Reveal>
          <div className="section-topline">LOCAL EXPERTS. REAL RESULTS.</div>
          <div className="section-heading-row">
            <h2 className="section-heading">Meet the people who<br /><span className="gold">make it happen.</span></h2>
            <Link to="/customer/discover" className="text-link">Find a professional <ArrowRight size={17} /></Link>
          </div>
        </Reveal>
        <div className="provider-grid">
          {providers.slice(0, 3).map((provider, index) => (
            <Reveal key={provider.id} delay={index * .12}>
              <ProviderCard provider={provider} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhySection() {
  const features = [
    [Search, "Find the right fit", "Compare local professionals and choose what works for you."],
    [BadgeCheck, "Profiles you can explore", "Understand experience, services, ratings and prices."],
    [CalendarCheck, "Booking made simple", "Request a convenient slot and follow your booking."],
    [Star, "Your experience matters", "Share feedback after your service is complete."]
  ];

  return (
    <section className="section why-section" id="about">
      <div className="container">
        <div className="why-grid">
          <Reveal>
            <div className="section-topline">THE SERVEEASE DIFFERENCE</div>
            <h2 className="section-heading">Good service should feel <span className="gold">effortless.</span></h2>
            <p className="muted">We bring customers and local service professionals together in one convenient place.</p>
            <Link to="/register" className="btn btn-primary">Join ServeEase <ArrowRight size={18} /></Link>
          </Reveal>
          <div className="feature-grid">
            {features.map(([Icon, title, text], i) => (
              <Reveal key={title} delay={i * .08}>
                <div className="feature-item">
                  <span className="category-icon"><Icon size={22} /></span>
                  <h3>{title}</h3>
                  <p className="muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
