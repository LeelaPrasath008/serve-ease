import { motion } from "motion/react";
import { Check } from "lucide-react";

export default function VerifiedBadge({ verified = false, size = "md", showLabel = true }) {
  if (!verified) return null;

  return (
    <motion.span
      className={`svpi-verified-badge svpi-${size}`}
      title="ServeEase Verified Professional (Frontend Demo Verification)"
      initial={{ scale: 0.75, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 360, damping: 22 }}
    >
      <span className="svpi-check-circle">
        <Check size={size === "sm" ? 11 : 13} strokeWidth={3} />
      </span>
      {showLabel && <span className="svpi-label">ServeEase Verified</span>}
    </motion.span>
  );
}
