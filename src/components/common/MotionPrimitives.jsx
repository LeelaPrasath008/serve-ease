import { useEffect, useState } from "react";
import { motion } from "motion/react";

export function AnimatedCounter({ value, prefix = "", suffix = "", duration = 900 }) {
  const numeric = typeof value === "number" ? value : parseFloat(String(value).replace(/[^0-9.]/g, ""));
  const isFloat = String(value).includes(".");
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (Number.isNaN(numeric)) return;
    let start = 0;
    const startTime = performance.now();
    let frame;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (numeric - start) * eased;
      setDisplay(current);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [numeric, duration]);

  if (Number.isNaN(numeric)) {
    return <span>{prefix}{value}{suffix}</span>;
  }

  const formatted = isFloat
    ? display.toFixed(1)
    : Math.round(display).toLocaleString("en-IN");

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function SpotlightCard({ children, className = "", style = {}, ...props }) {
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y, active: true });
  };

  return (
    <motion.div
      className={`spotlight-card panel ${className}`}
      style={{
        "--spot-x": `${coords.x}%`,
        "--spot-y": `${coords.y}%`,
        "--spot-opacity": coords.active ? 1 : 0,
        ...style
      }}
      onMouseMove={handleMove}
      onMouseLeave={() => setCoords((c) => ({ ...c, active: false }))}
      whileHover={{ y: -5, transition: { type: "spring", stiffness: 320, damping: 22 } }}
      {...props}
    >
      <div className="spotlight-glow" aria-hidden="true" />
      <div className="spotlight-content">{children}</div>
    </motion.div>
  );
}

export function StaggerGrid({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.065 } }
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 20, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
        }
      }}
    >
      {children}
    </motion.div>
  );
}

export function DonutRing({ percent = 0, label = "", sublabel = "", color = "var(--role-accent, #35d18a)" }) {
  const safePct = Math.max(0, Math.min(100, Math.round(percent)));
  const radius = 38;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="donut-ring-card">
      <div className="donut-svg-wrap">
        <svg viewBox="0 0 96 96" className="donut-svg">
          <circle cx="48" cy="48" r={radius} className="donut-track" />
          <motion.circle
            cx="48"
            cy="48"
            r={radius}
            className="donut-progress"
            stroke={color}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - (circumference * safePct) / 100 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <div className="donut-center">
          <strong>{safePct}%</strong>
        </div>
      </div>
      <div className="donut-meta">
        <strong>{label}</strong>
        {sublabel && <small className="muted">{sublabel}</small>}
      </div>
    </div>
  );
}

export function FloatingParticles({ count = 12 }) {
  const dots = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(i * 19 + 7) % 94}%`,
    top: `${(i * 27 + 11) % 88}%`,
    size: 4 + (i % 4) * 2,
    delay: (i % 5) * 0.6,
    duration: 5 + (i % 4) * 1.5,
    gold: i % 2 === 0
  }));

  return (
    <div className="floating-particles" aria-hidden="true">
      {dots.map((d) => (
        <motion.span
          key={d.id}
          className={`particle-dot ${d.gold ? "particle-gold" : "particle-emerald"}`}
          style={{ left: d.left, top: d.top, width: d.size, height: d.size }}
          animate={{
            y: [0, -24, 0],
            x: [0, d.gold ? 10 : -10, 0],
            opacity: [0.18, 0.75, 0.18],
            scale: [0.85, 1.25, 0.85]
          }}
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}


export function MagneticButton({ children, className = "", onClick, type = "button", ...props }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    setPos({ x, y });
  };

  return (
    <motion.button
      type={type}
      className={className}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      whileTap={{ scale: 0.96 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function AnimatedLineChart({ data = [], color = "#35d18a", height = 130 }) {
  if (!data.length) return null;
  const max = Math.max(...data.map((d) => d.value), 1);
  const w = 360;
  const h = height;
  const padX = 18;
  const padY = 16;
  const stepX = (w - padX * 2) / Math.max(data.length - 1, 1);

  const pts = data.map((d, i) => ({
    x: padX + i * stepX,
    y: h - padY - ((d.value / max) * (h - padY * 2)),
    ...d
  }));

  const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaD = `${pathD} L ${pts[pts.length - 1].x} ${h - padY} L ${pts[0].x} ${h - padY} Z`;

  return (
    <div className="sparkline-wrap">
      <svg viewBox={`0 0 ${w} ${h}`} className="sparkline-svg" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`grad-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.32" />
            <stop offset="100%" stopColor={color} stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <motion.path
          d={areaD}
          fill={`url(#grad-${color.replace("#", "")})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
        />
        <motion.path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        {pts.map((p, i) => (
          <motion.circle
            key={p.label}
            cx={p.x}
            cy={p.y}
            r="4.5"
            fill="#07140f"
            stroke={color}
            strokeWidth="2.5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 + i * 0.08 }}
          />
        ))}
      </svg>
      <div className="sparkline-labels">
        {pts.map((p) => (
          <span key={p.label}>{p.label}</span>
        ))}
      </div>
    </div>
  );
}
