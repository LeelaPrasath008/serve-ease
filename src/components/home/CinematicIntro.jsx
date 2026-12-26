import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, SkipForward, ShieldCheck } from "lucide-react";

const TITLE = "SERVEEASE".split("");
const STAGE_LINES = [
  "CALIBRATING VERIFIED LOCAL NETWORK",
  "THE ART OF SEAMLESS SERVICES",
  "WELCOME TO SERVEEASE"
];

export default function CinematicIntro({ forceShow = false, onDone }) {
  const [visible, setVisible] = useState(() => {
    if (forceShow) return true;
    try {
      return !sessionStorage.getItem("serveease_intro_seen_v5");
    } catch {
      return true;
    }
  });
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (forceShow) {
      setStage(0);
      setVisible(true);
    }
  }, [forceShow]);

  useEffect(() => {
    if (!visible) return;
    const s1 = setTimeout(() => setStage(1), 1300);
    const s2 = setTimeout(() => setStage(2), 2600);
    const end = setTimeout(() => finish(), 4400);
    return () => {
      clearTimeout(s1);
      clearTimeout(s2);
      clearTimeout(end);
    };
  }, [visible]);

  const finish = () => {
    try {
      sessionStorage.setItem("serveease_intro_seen_v5", "1");
    } catch {}
    setVisible(false);
    if (onDone) onDone();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="ultimate-intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Theatrical Cinema Letterbox Bars */}
          <motion.div
            className="cinema-bar cinema-bar-top"
            initial={{ y: -60 }}
            animate={{ y: 0 }}
            exit={{ y: -60 }}
            transition={{ duration: 0.6 }}
          />
          <motion.div
            className="cinema-bar cinema-bar-bottom"
            initial={{ y: 60 }}
            animate={{ y: 0 }}
            exit={{ y: 60 }}
            transition={{ duration: 0.6 }}
          />

          {/* Volumetric Beams & Starfield Grid */}
          <div className="cinematic-grid-overlay" />
          <motion.div
            className="ultimate-aurora aurora-emerald"
            animate={{ scale: [0.9, 1.25, 1], opacity: [0.25, 0.55, 0.35], rotate: [0, 30, 0] }}
            transition={{ duration: 4.4, ease: "easeInOut" }}
          />
          <motion.div
            className="ultimate-aurora aurora-gold"
            animate={{ scale: [1.1, 0.85, 1.15], opacity: [0.2, 0.45, 0.25], rotate: [0, -25, 0] }}
            transition={{ duration: 4.4, ease: "easeInOut" }}
          />

          {/* Diagonal Laser Light Sweep */}
          <motion.div
            className="ultimate-light-sweep"
            initial={{ x: "-140%", opacity: 0 }}
            animate={{ x: "220%", opacity: [0, 1, 0.9, 0] }}
            transition={{ delay: 0.75, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Orbital Rings behind Emblem */}
          <div className="ultimate-stage-center">
            <div className="orbital-emblem-wrap">
              <motion.span
                className="orbital-ring ring-outer"
                initial={{ scale: 0.4, opacity: 0, rotate: -90 }}
                animate={{ scale: 1, opacity: 1, rotate: 180 }}
                transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.span
                className="orbital-ring ring-inner"
                initial={{ scale: 0.4, opacity: 0, rotate: 90 }}
                animate={{ scale: 1, opacity: 1, rotate: -180 }}
                transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.div
                className="ultimate-emblem-core"
                initial={{ scale: 0.3, opacity: 0, rotate: -25 }}
                animate={{ scale: [0.3, 1.12, 1], opacity: 1, rotate: 0 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              >
                <Sparkles size={32} />
              </motion.div>
            </div>

            {/* Dynamic Stage Kicker */}
            <AnimatePresence mode="wait">
              <motion.span
                key={stage}
                className="ultimate-kicker"
                initial={{ opacity: 0, y: 8, letterSpacing: "0.35em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "0.24em" }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
              >
                {STAGE_LINES[stage]}
              </motion.span>
            </AnimatePresence>

            {/* 3D Staggered Movie Title Reveal */}
            <div className="ultimate-title-row" aria-label="ServeEase">
              {TITLE.map((char, idx) => (
                <motion.span
                  key={idx}
                  className={idx >= 5 ? "ultimate-char gold" : "ultimate-char"}
                  initial={{ opacity: 0, y: 44, rotateX: -75, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                  transition={{
                    delay: 0.55 + idx * 0.065,
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </div>

            {/* Subtitle & Verified Pill */}
            <motion.p
              className="ultimate-subtitle"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.45, duration: 0.6 }}
            >
              Your World. Your Services. One Seamless Connection.
            </motion.p>

            <motion.div
              className="ultimate-trust-chip"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.85, duration: 0.5 }}
            >
              <ShieldCheck size={14} /> Verified Professionals · Live Booking · SVPI Identity
            </motion.div>

            {/* Cinematic Progress Track */}
            <div className="cinematic-progress-track">
              <motion.div
                className="cinematic-progress-bar"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 4.1, ease: "linear" }}
              />
            </div>
          </div>

          <button type="button" className="cinematic-skip" onClick={finish}>
            Skip Intro <SkipForward size={15} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
