
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Sparkles, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Sparkles size={15} /> YOUR HOME. OUR PRIORITY.
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
          >
            Every service.
            <br />
            One <span className="gradient-text">seamless</span>
            <br />
            experience.
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .4 }}
          >
            Discover trusted local professionals, book services with confidence
            and make everyday life a little easier.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .55 }}
          >
            <Link to="/customer/discover" className="btn btn-primary">
              Explore services <ArrowRight size={18} />
            </Link>
            <Link to="/register?role=provider" className="btn btn-outline">
              Become a provider
            </Link>
          </motion.div>

          <div className="hero-trust">
            <div className="trust-avatars">
              <span>AK</span><span>PR</span><span>VS</span><span>+</span>
            </div>
            <div>
              <strong>Trusted local professionals</strong>
              <p className="muted">Quality help, just a booking away.</p>
            </div>
          </div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: .9, x: 35 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: .9, delay: .2 }}
        >
          <div className="hero-photo-frame">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"
              alt="Beautiful modern home"
            />
            <div className="hero-photo-overlay" />
          </div>

          <motion.div className="floating-card floating-top" animate={{ y: [0, -9, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
            <span className="floating-icon"><CheckCircle2 /></span>
            <div><strong>Trusted professionals</strong><small>Quality you can count on</small></div>
          </motion.div>

          <motion.div className="floating-card floating-bottom" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 4.5 }}>
            <span className="floating-icon gold-icon"><Play /></span>
            <div><strong>Easy booking</strong><small>From search to service</small></div>
          </motion.div>

          <div className="hero-image-caption">
            <span>01 / 04</span>
            <span>Better living starts here</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
