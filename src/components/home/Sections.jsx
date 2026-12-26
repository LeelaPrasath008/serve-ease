import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles, Wrench, Zap, Paintbrush, Refrigerator, Trees, Scissors, Hammer, Truck, Grid2X2,
  ArrowRight, Search, CalendarCheck, BadgeCheck, Star, ShieldCheck, CheckCircle2,
  ChevronDown, Users, BriefcaseBusiness, Clock, Award, Mail, Phone, MapPin, Send
} from "lucide-react";
import Reveal from "../common/Reveal";
import ProviderCard from "../common/ProviderCard";
import { AnimatedCounter, SpotlightCard } from "../common/MotionPrimitives";
import { categories, providers } from "../../data/providers";

const icons = { Sparkles, Wrench, Zap, Paintbrush, Refrigerator, Trees, Scissors, Hammer, Truck, Grid: Grid2X2 };

export function ServicesSection() {
  return (
    <section className="section" id="services">
      <div className="container">
        <Reveal>
          <div className="section-topline">SERVICE CATEGORIES</div>
          <div className="section-heading-row">
            <h2 className="section-heading">Everything your home needs.<br /><span className="gold">All in one place.</span></h2>
            <Link to="/customer/discover" className="text-link">Explore all services <ArrowRight size={17} /></Link>
          </div>
        </Reveal>

        <div className="category-grid category-grid-expanded">
          {categories.map((category, index) => {
            const Icon = icons[category.icon] || Sparkles;
            return (
              <Reveal key={category.id} delay={index * 0.045}>
                <Link to={`/customer/discover?category=${category.id}`} className="category-card panel interactive-card">
                  <span className="category-icon"><Icon size={24} /></span>
                  <h3>{category.name}</h3>
                  <p className="muted">{category.description}</p>
                  <span className="category-arrow"><ArrowRight size={18} /></span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const CUSTOMER_JOURNEY = [
  { num: "01", title: "Discover", desc: "Explore Admin-verified local services and find trusted professionals near you.", icon: Search, tag: "STEP 01 · EXPLORE" },
  { num: "02", title: "Compare", desc: "Review provider profiles, transparent pricing, ratings, and verified reviews.", icon: ShieldCheck, tag: "STEP 02 · EVALUATE" },
  { num: "03", title: "Book", desc: "Pick your preferred date, time slot, and service address in seconds.", icon: CalendarCheck, tag: "STEP 03 · SCHEDULE" },
  { num: "04", title: "Confirm", desc: "Your provider receives the request immediately and confirms your slot.", icon: CheckCircle2, tag: "STEP 04 · VERIFY" },
  { num: "05", title: "Experience", desc: "Track live job progress from Accepted to In Progress and Completed.", icon: Clock, tag: "STEP 05 · TRACK LIVE" },
  { num: "06", title: "Review", desc: "Rate your experience and leave a verified review to help the community.", icon: Star, tag: "STEP 06 · FEEDBACK" }
];

const PROVIDER_JOURNEY = [
  { num: "01", title: "Join ServeEase", desc: "Create your Service Provider account and open your Provider Studio.", icon: Users, tag: "STEP 01 · ONBOARD" },
  { num: "02", title: "Build Your Profile", desc: "Showcase your skills, service areas, experience, and working hours.", icon: BriefcaseBusiness, tag: "STEP 02 · PROFILE" },
  { num: "03", title: "Submit for Verification", desc: "List your services and submit them to Admin for quality review.", icon: ShieldCheck, tag: "STEP 03 · SUBMIT" },
  { num: "04", title: "Get Approved", desc: "Once approved by Admin, your services go live to all customers.", icon: BadgeCheck, tag: "STEP 04 · GO LIVE" },
  { num: "05", title: "Manage Bookings", desc: "Accept requests, update job status, and stay organised effortlessly.", icon: CalendarCheck, tag: "STEP 05 · DELIVER" },
  { num: "06", title: "Grow Your Business", desc: "Monitor completed jobs, demo revenue charts, and customer ratings.", icon: Award, tag: "STEP 06 · SCALE" }
];

export function RoadmapSection() {
  const [journey, setJourney] = useState("customer");
  const steps = journey === "customer" ? CUSTOMER_JOURNEY : PROVIDER_JOURNEY;

  return (
    <section className="section roadmap-section" id="how-it-works">
      <div className="container">
        <Reveal>
          <div className="section-topline">ANIMATED JOURNEY ROADMAP</div>
          <div className="section-heading-row" style={{ alignItems: "center" }}>
            <div>
              <h2 className="section-heading">How ServeEase <span className="gold">works.</span></h2>
              <p className="muted section-intro">Follow the interactive 6-stage roadmap from discovery to completion.</p>
            </div>
            <div className="journey-toggle panel">
              <button
                type="button"
                className={journey === "customer" ? "journey-btn active" : "journey-btn"}
                onClick={() => setJourney("customer")}
              >
                <Users size={15} /> Customer Journey
              </button>
              <button
                type="button"
                className={journey === "provider" ? "journey-btn active" : "journey-btn"}
                onClick={() => setJourney("provider")}
              >
                <BriefcaseBusiness size={15} /> Provider Journey
              </button>
            </div>
          </div>
        </Reveal>

        <div className="animated-roadmap-wrap">
          {/* Central glowing spine */}
          <div className="roadmap-spine-track" aria-hidden="true">
            <motion.div
              key={`spine-${journey}`}
              className="roadmap-spine-fill"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={journey}
              className="roadmap-timeline-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {steps.map((step, idx) => {
                const Icon = step.icon;
                const isLeft = idx % 2 === 0;
                return (
                  <motion.div
                    key={step.num}
                    className={`roadmap-row ${isLeft ? "roadmap-row-left" : "roadmap-row-right"}`}
                    initial={{ opacity: 0, x: isLeft ? -36 : 36, y: 16 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="roadmap-card-slot">
                      <motion.div
                        className="roadmap-pro-card panel"
                        whileHover={{ y: -6, scale: 1.015 }}
                        transition={{ type: "spring", stiffness: 300, damping: 22 }}
                      >
                        <div className="roadmap-card-header">
                          <span className="roadmap-pro-icon"><Icon size={19} /></span>
                          <span className="roadmap-stage-tag">{step.tag}</span>
                        </div>
                        <h3>{step.title}</h3>
                        <p className="muted">{step.desc}</p>
                        <span className="roadmap-connector" aria-hidden="true" />
                      </motion.div>
                    </div>

                    <div className="roadmap-center-node">
                      <motion.div
                        className="roadmap-node-circle"
                        initial={{ scale: 0.6, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.4, delay: idx * 0.08 + 0.1 }}
                      >
                        <span>{step.num}</span>
                      </motion.div>
                    </div>

                    <div className="roadmap-empty-slot" aria-hidden="true" />
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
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
          <div className="section-topline">POPULAR VERIFIED SERVICES</div>
          <div className="section-heading-row">
            <h2 className="section-heading">Meet the people who<br /><span className="gold">make it happen.</span></h2>
            <Link to="/customer/discover" className="text-link">Find a professional <ArrowRight size={17} /></Link>
          </div>
        </Reveal>
        <div className="provider-grid">
          {providers.slice(0, 3).map((provider, index) => (
            <Reveal key={provider.id} delay={index * 0.1}>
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
    [Search, "Find the right fit", "Filter by category, location, rating, and price to pick the best pro."],
    [BadgeCheck, "Admin-verified listings", "Every new service is reviewed and approved by Admin before going live."],
    [CalendarCheck, "Live booking timeline", "Follow every stage from Requested to Accepted, In Progress, and Completed."],
    [Star, "Authentic customer reviews", "Verified ratings and reviews after completed bookings build real trust."]
  ];

  return (
    <section className="section why-section" id="about">
      <div className="container">
        <div className="why-grid">
          <Reveal>
            <div className="section-topline">WHY CHOOSE SERVEEASE</div>
            <h2 className="section-heading">Good service should feel <span className="gold">effortless.</span></h2>
            <p className="muted">We bring customers, local service professionals, and quality verification together in one modern SaaS platform.</p>
            <Link to="/register" className="btn btn-primary">Join ServeEase <ArrowRight size={18} /></Link>
          </Reveal>
          <div className="feature-grid">
            {features.map(([Icon, title, text], i) => (
              <Reveal key={title} delay={i * 0.08}>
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

export function BenefitsAndTrustSection() {
  const stats = [
    { label: "Verified Services", value: 120, suffix: "+" },
    { label: "Completed Bookings (Demo)", value: 1450, suffix: "+" },
    { label: "Average Rating", value: 4.9, suffix: " ★" },
    { label: "Service Categories", value: 10, suffix: "" }
  ];

  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <div className="section-topline">BUILT FOR EVERYONE · TRUST & SAFETY</div>
          <h2 className="section-heading">Designed for customers & <span className="gold">growing pros.</span></h2>
        </Reveal>

        <div className="benefits-dual-grid">
          <SpotlightCard style={{ padding: 28 }}>
            <span className="section-topline">CUSTOMER BENEFITS</span>
            <h3>Book with complete peace of mind</h3>
            <ul className="benefit-list">
              <li><CheckCircle2 size={16} /> Browse only Admin-verified local services</li>
              <li><CheckCircle2 size={16} /> Transparent starting prices with zero hidden surprises</li>
              <li><CheckCircle2 size={16} /> Live 4-stage booking timeline & instant notifications</li>
              <li><CheckCircle2 size={16} /> Save favourites and share verified post-service reviews</li>
            </ul>
          </SpotlightCard>

          <SpotlightCard style={{ padding: 28 }}>
            <span className="section-topline">PROVIDER BENEFITS</span>
            <h3>Turn your skills into a thriving business</h3>
            <ul className="benefit-list">
              <li><CheckCircle2 size={16} /> Dedicated Provider Studio with analytics & revenue charts</li>
              <li><CheckCircle2 size={16} /> Submit services for Admin verification & earn trust badges</li>
              <li><CheckCircle2 size={16} /> Full control over weekly availability & booking requests</li>
              <li><CheckCircle2 size={16} /> Build reputation with real customer ratings & feedback</li>
            </ul>
          </SpotlightCard>
        </div>

        <div className="platform-stats-strip">
          {stats.map((st) => (
            <div key={st.label} className="platform-stat-box panel">
              <strong><AnimatedCounter value={st.value} suffix={st.suffix} /></strong>
              <small className="muted">{st.label}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsAndFaqSection() {
  const [openFaq, setOpenFaq] = useState(0);

  const testimonials = [
    { name: "Divya Ramesh", area: "Adyar, Chennai", role: "Homeowner", quote: "Booked a plumber in two minutes. I loved tracking the status from Accepted to Completed right in the dashboard." },
    { name: "Arun Kumar", area: "Anna Nagar, Chennai", role: "Service Provider", quote: "The Provider Studio makes managing requests, availability, and my service approvals effortless." },
    { name: "Karthik Subramanian", area: "Velachery, Chennai", role: "Customer", quote: "Knowing every listed service is verified by the Admin gives me real confidence before inviting someone home." }
  ];

  const faqs = [
    { q: "How does Admin service verification work?", a: "When a Service Provider adds a new service, it enters Pending status. Once the Admin approves it in the Admin Command Center, it immediately becomes visible to Customers." },
    { q: "Can I test Customer, Provider, and Admin portals in this demo?", a: "Yes! Click Sign In and use the Instant Demo Access buttons to switch between Customer, Provider, and Admin portals anytime—no code editing required." },
    { q: "Is my data saved if I refresh the browser?", a: "Yes, all profiles, services, approvals, bookings, reviews, and notifications are persisted in your browser's localStorage. You can also reset demo data anytime from the sidebar." },
    { q: "Can customers edit or delete their reviews?", a: "Yes. After a booking is marked Completed, customers can submit a 1–5 star review and edit or delete it later from My Bookings." }
  ];

  return (
    <section className="section why-section" id="faq">
      <div className="container">
        <Reveal>
          <div className="section-topline">CUSTOMER TESTIMONIALS</div>
          <h2 className="section-heading">Trusted by local <span className="gold">communities.</span></h2>
        </Reveal>

        <div className="testimonials-grid">
          {testimonials.map((t, idx) => (
            <Reveal key={t.name} delay={idx * 0.08}>
              <div className="testimonial-card panel">
                <div className="gold" style={{ marginBottom: 10 }}>★★★★★</div>
                <p>"{t.quote}"</p>
                <div className="testimonial-author">
                  <strong>{t.name}</strong>
                  <small className="muted">{t.role} · {t.area}</small>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div style={{ marginTop: 80 }}>
          <Reveal>
            <div className="section-topline">FREQUENTLY ASKED QUESTIONS</div>
            <h2 className="section-heading">Got questions? <span className="gold">We've got answers.</span></h2>
          </Reveal>

          <div className="faq-list">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="faq-item panel">
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown size={18} style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.25s" }} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        className="faq-answer"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <p className="muted">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


export function AboutStorySection() {
  const pillars = [
    { num: "01", title: "Crafted for Trust", desc: "Every professional identity and service listing goes through transparent Admin verification." },
    { num: "02", title: "Effortless Booking", desc: "From searching to live 4-stage progress tracking and verified reviews in one seamless flow." },
    { num: "03", title: "Empowering Local Pros", desc: "Dedicated Provider Studio with analytics, availability controls, and a permanent Verified ID." }
  ];

  return (
    <section className="section about-story-section" id="our-story">
      <div className="container">
        <div className="about-story-grid">
          <Reveal>
            <div className="section-topline">ABOUT SERVEEASE · OUR STORY IN MOTION</div>
            <h2 className="section-heading">The art of <span className="gold">seamless</span> local services.</h2>
            <p className="muted" style={{ fontSize: "1.02rem", lineHeight: 1.75, maxWidth: 540 }}>
              ServeEase was built to bridge the gap between busy households and skilled local professionals.
              Instead of endless phone calls and uncertain pricing, we bring verified talent, clear schedules,
              and live job tracking into a single calm, modern platform.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 22, flexWrap: "wrap" }}>
              <Link to="/verify-id" className="btn btn-outline">Verify a Provider ID</Link>
              <Link to="/register?role=provider" className="btn btn-primary">Partner with us <ArrowRight size={17} /></Link>
            </div>
          </Reveal>

          <div className="about-pillars-stack">
            {pillars.map((p, idx) => (
              <Reveal key={p.num} delay={idx * 0.08}>
                <SpotlightCard style={{ padding: "20px 22px" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                    <span className="digital-id-chip chip-gold">{p.num}</span>
                    <div>
                      <h3 style={{ margin: "0 0 6px", fontSize: "1.08rem" }}>{p.title}</h3>
                      <p className="muted" style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.6 }}>{p.desc}</p>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactHubSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || !message.trim()) return;
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-hub-grid">
          <Reveal>
            <div className="section-topline">CONTACT · CONNECTION HUB</div>
            <h2 className="section-heading">Let's start a <span className="gold">conversation.</span></h2>
            <p className="muted" style={{ maxWidth: 460, lineHeight: 1.7 }}>
              Have questions about booking a service, verifying your Provider ID, or partnering with ServeEase? Reach out anytime.
            </p>
            <div className="contact-info-list">
              <div className="contact-info-item"><Mail size={18} /> <span>support@serveease.demo</span></div>
              <div className="contact-info-item"><Phone size={18} /> <span>+91 90000 00001 (Mon–Sat, 9 AM – 7 PM)</span></div>
              <div className="contact-info-item"><MapPin size={18} /> <span>Chennai, Tamil Nadu, India</span></div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="panel stacked-form" style={{ padding: 28 }} onSubmit={handleSubmit}>
              <h3 style={{ margin: 0 }}>Send us a message</h3>
              {sent ? (
                <div className="wizard-summary-box" style={{ textAlign: "center", padding: 22 }}>
                  <CheckCircle2 size={36} style={{ color: "var(--emerald-bright)", marginBottom: 8 }} />
                  <strong>Message received (Demo)</strong>
                  <p className="muted" style={{ margin: "6px 0 14px" }}>Thank you for reaching out! Our team will get back to you shortly.</p>
                  <button type="button" className="btn btn-outline" onClick={() => setSent(false)}>Send another</button>
                </div>
              ) : (
                <>
                  <div className="form-two-col">
                    <label>Your Name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required /></label>
                    <label>Email Address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></label>
                  </div>
                  <label>Message<textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How can we help you?" required /></label>
                  <button type="submit" className="btn btn-primary" style={{ justifySelf: "start" }}>
                    <Send size={16} /> Send Message
                  </button>
                </>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}


export function TrustMarquee() {
  const items = [
    "100% Admin-Verified Services",
    "Permanent SVPI Provider IDs",
    "Live 4-Stage Booking Timeline",
    "10+ Local Service Categories",
    "Transparent Starting Prices",
    "Verified Customer Reviews",
    "Instant Demo Portals"
  ];
  const repeated = [...items, ...items];

  return (
    <div className="trust-marquee-strip" aria-label="ServeEase highlights">
      <div className="trust-marquee-track">
        {repeated.map((text, idx) => (
          <span key={idx} className="marquee-pill">
            <Sparkles size={13} className="gold" /> {text}
          </span>
        ))}
      </div>
    </div>
  );
}
