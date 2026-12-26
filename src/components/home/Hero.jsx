import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight, CheckCircle2, Sparkles, Play, Film,
  UserRound, BriefcaseBusiness, ShieldCheck, Search, Star
} from "lucide-react";
import { FloatingParticles, AnimatedCounter, MagneticButton } from "../common/MotionPrimitives";

const PORTAL_CARDS = [
  { to: "/login?role=customer", label: "Customer Login", desc: "Browse & book verified pros", icon: UserRound, accent: "emerald" },
  { to: "/login?role=provider", label: "Provider Studio", desc: "Manage jobs & earnings", icon: BriefcaseBusiness, accent: "teal" },
  { to: "/login?role=admin", label: "Admin Control", desc: "Verify services & analytics", icon: ShieldCheck, accent: "gold" }
];

const HERO_SLIDES = [
  {
    tag: "01 / 03 · HOME CLEANING",
    title: "Spotless Deep Cleaning",
    pro: "Priya Home Care · SE-PRV-2026-0003",
    price: "₹799",
    rating: "4.9",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"
  },
  {
    tag: "02 / 03 · PLUMBING",
    title: "Precision Leak & Pipe Care",
    pro: "Arun Kumar · SE-PRV-2026-0001",
    price: "₹499",
    rating: "4.9",
    img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200"
  },
  {
    tag: "03 / 03 · ELECTRICAL",
    title: "Licensed Home Electricals",
    pro: "Vijay Electricals · SE-PRV-2026-0002",
    price: "₹599",
    rating: "4.9",
    img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1200"
  }
];

const QUICK_TAGS = [
  { label: "Home Cleaning", id: "cleaning" },
  { label: "Plumbing", id: "plumbing" },
  { label: "Electrical", id: "electrical" },
  { label: "Painting", id: "painting" },
  { label: "Appliance Repair", id: "appliance" }
];

export default function Hero({ onReplayIntro }) {
  const navigate = useNavigate();
  const [mouse, setMouse] = useState({ x: 50, y: 35, rx: 0, ry: 0 });
  const [slideIdx, setSlideIdx] = useState(0);
  const [quickQuery, setQuickQuery] = useState("");

  useEffect(() => {
    const t = setInterval(() => setSlideIdx((i) => (i + 1) % HERO_SLIDES.length), 4600);
    return () => clearInterval(t);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setMouse({
      x: px * 100,
      y: py * 100,
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9
    });
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    navigate(quickQuery.trim() ? `/customer/discover` : "/customer/discover");
  };

  const activeSlide = HERO_SLIDES[slideIdx];

  return (
    <section
      className="hero-section hero-interactive"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouse((m) => ({ ...m, rx: 0, ry: 0 }))}
      style={{ "--hero-x": `${mouse.x}%`, "--hero-y": `${mouse.y}%` }}
    >
      <div className="hero-mouse-light" aria-hidden="true" />
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />
      <FloatingParticles count={16} />

      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.div
            className="eyebrow live-eyebrow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="live-pulse-dot" />
            <Sparkles size={14} /> THE ART OF SEAMLESS SERVICES
          </motion.div>

          <motion.h1
            className="hero-headline-balanced"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Your World. Your Services.
            <br />
            One <span className="gradient-text shimmer-text">Seamless Connection.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.6 }}
          >
            Find Admin-verified local professionals, book effortlessly, and track every service experience live in one place.
          </motion.p>

          {/* Interactive Quick Service Finder */}
          <motion.form
            className="hero-search-bar panel"
            onSubmit={handleQuickSearch}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 }}
          >
            <Search size={18} className="gold" />
            <input
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="What do you need help with today? (e.g., Plumber, Cleaning...)"
            />
            <button type="submit" className="btn btn-primary hero-search-btn">
              Find Pros <ArrowRight size={16} />
            </button>
          </motion.form>

          <motion.div
            className="hero-quick-tags"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.42 }}
          >
            {QUICK_TAGS.map((t) => (
              <Link key={t.id} to={`/customer/discover?category=${t.id}`} className="hero-tag-pill">
                {t.label}
              </Link>
            ))}
          </motion.div>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48 }}
          >
            <Link to="/register" className="btn btn-primary">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link to="/verify-id" className="btn btn-outline">
              <ShieldCheck size={17} /> Verify Provider ID
            </Link>
            {onReplayIntro && (
              <MagneticButton className="btn btn-ghost-gold" onClick={onReplayIntro}>
                <Film size={16} /> Replay Intro
              </MagneticButton>
            )}
          </motion.div>

          <motion.div
            className="hero-mini-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.56 }}
          >
            <div><strong><AnimatedCounter value={120} suffix="+" /></strong><small>Verified Services</small></div>
            <div><strong><AnimatedCounter value={4.9} suffix=" ★" /></strong><small>Average Rating</small></div>
            <div><strong><AnimatedCounter value={10} /></strong><small>Service Categories</small></div>
          </motion.div>

          <motion.div
            className="hero-portal-strip"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.64 }}
          >
            {PORTAL_CARDS.map((p) => {
              const Icon = p.icon;
              return (
                <Link key={p.label} to={p.to} className={`hero-portal-card accent-${p.accent}`}>
                  <span className="hero-portal-icon"><Icon size={17} /></span>
                  <div>
                    <strong>{p.label}</strong>
                    <small>{p.desc}</small>
                  </div>
                </Link>
              );
            })}
          </motion.div>
        </div>

        {/* Interactive 3D-Tilt Rotating Showcase */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92, x: 35 }}
          animate={{ opacity: 1, scale: 1, x: 0, rotateX: mouse.rx, rotateY: mouse.ry }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          style={{ perspective: 1000, transformStyle: "preserve-3d" }}
        >
          <div className="hero-photo-frame">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeSlide.img}
                src={activeSlide.img}
                alt={activeSlide.title}
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.65 }}
              />
            </AnimatePresence>
            <div className="hero-photo-overlay" />

            <div className="hero-slide-hud">
              <span className="digital-id-chip chip-gold">{activeSlide.tag}</span>
              <h3>{activeSlide.title}</h3>
              <div className="hero-slide-meta">
                <span>{activeSlide.pro}</span>
                <strong className="gold">{activeSlide.price} · <Star size={12} fill="currentColor" style={{ display: "inline" }} /> {activeSlide.rating}</strong>
              </div>
              <div className="hero-slide-dots">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.tag}
                    type="button"
                    className={idx === slideIdx ? "active" : ""}
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <motion.div
            className="floating-card floating-top"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <span className="floating-icon"><CheckCircle2 /></span>
            <div><strong>Admin-Verified Pros</strong><small>SVPI ID & Document checked</small></div>
          </motion.div>

          <motion.div
            className="floating-card floating-bottom"
            animate={{ y: [0, 9, 0] }}
            transition={{ repeat: Infinity, duration: 4.6, ease: "easeInOut" }}
          >
            <span className="floating-icon gold-icon"><Play /></span>
            <div><strong>Live Booking Flow</strong><small>Book → Track → Review</small></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
