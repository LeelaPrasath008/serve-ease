import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, SkipForward } from "lucide-react";
import { FloatingParticles } from "../common/MotionPrimitives";

const TITLE = "SERVEEASE";

export default function CinematicIntro({ forceShow = false, onDone }) {
  const [visible, setVisible] = useState(() => {
    if (forceShow) return true;
    try {
      return !sessionStorage.getItem("serveease_intro_seen");
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (forceShow) setVisible(true);
  }, [forceShow]);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      finish();
    }, 3800);
    return () => clearTimeout(timer);
  }, [visible]);

  const finish = () => {
    try {
      sessionStorage.setItem("serveease_intro_seen", "1");
    } catch {}
    setVisible(false);
    if (onDone) onDone();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="cinematic-beam beam-a" />
          <div className="cinematic-beam beam-b" />
          <div className="cinematic-grid-overlay" />
          <FloatingParticles count={18} />

          <span className="cinematic-corner corner-tl" />
          <span className="cinematic-corner corner-tr" />
          <span className="cinematic-corner corner-bl" />
          <span className="cinematic-corner corner-br" />

          <div className="cinematic-center">
            <motion.div
              className="cinematic-emblem"
              initial={{ scale: 0.4, opacity: 0, rotate: -35 }}
              animate={{ scale: [0.4, 1.08, 1], opacity: 1, rotate: 0 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
            >
              <Sparkles size={34} />
            </motion.div>

            <motion.div
              className="cinematic-kicker"
              initial={{ opacity: 0, letterSpacing: "0.55em" }}
              animate={{ opacity: 1, letterSpacing: "0.28em" }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              PRESENTS · LOCAL SERVICES, ELEVATED
            </motion.div>

            <div className="cinematic-title-wrap">
              <div className="cinematic-title" aria-label="ServeEase">
                {TITLE.split("").map((ch, idx) => (
                  <motion.span
                    key={idx}
                    className={idx >= 5 ? "gold" : ""}
                    initial={{ opacity: 0, y: 40, filter: "blur(12px)", rotateX: 45 }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)", rotateX: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.35 + idx * 0.065,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </div>
              <motion.div
                className="emerald-light-sweep"
                initial={{ x: "-120%" }}
                animate={{ x: "220%" }}
                transition={{ duration: 1.35, delay: 1.05, ease: "easeInOut" }}
              />
            </div>

            <motion.p
              className="cinematic-tagline"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.25 }}
            >
              Every Service. One Seamless Experience.
            </motion.p>

            <div className="cinematic-progress-track">
              <motion.div
                className="cinematic-progress-bar"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3.5, ease: "easeInOut" }}
              />
            </div>
          </div>

          <motion.button
            className="cinematic-skip"
            onClick={finish}
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            Skip intro <SkipForward size={15} />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
