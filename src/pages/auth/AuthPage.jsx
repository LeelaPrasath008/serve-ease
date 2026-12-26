import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Eye, EyeOff, ArrowLeft, Sparkles, UserRound, BriefcaseBusiness,
  ShieldCheck, Zap, Clock, CheckCircle2, Mail, Lock, Phone, MapPin, ArrowRight
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { categories } from "../../data/providers";
import Logo from "../../components/common/Logo";
import { FloatingParticles } from "../../components/common/MotionPrimitives";

const LOGIN_ROLES = [
  { id: "customer", label: "Customer", icon: UserRound },
  { id: "provider", label: "Provider", icon: BriefcaseBusiness },
  { id: "admin", label: "Admin", icon: ShieldCheck }
];

const REGISTER_ROLES = LOGIN_ROLES.filter((r) => r.id !== "admin");

const ROLE_STORIES = {
  customer: {
    eyebrow: "PERSONAL SERVICE WORLD",
    headline: "Your everyday services.",
    accent: "Simplified.",
    lead: "Browse Admin-verified professionals, track live booking timelines, and earn customer achievements.",
    highlights: [
      { title: "Admin-Verified Listings", desc: "Only verified services appear in your discovery gallery." },
      { title: "Live Booking Journey", desc: "Track every stage from Requested to Completed." },
      { title: "Permanent Customer ID", desc: "Receive your unique SE-CUS digital member identity." }
    ]
  },
  provider: {
    eyebrow: "PROFESSIONAL GROWTH WORLD",
    headline: "Grow your service",
    accent: "business.",
    lead: "List your services, earn a ServeEase Verified Professional ID (SE-PRV), and manage jobs from one studio.",
    highlights: [
      { title: "Verified Provider ID", desc: "Unlock your permanent SE-PRV-YYYY-XXXX identity badge." },
      { title: "Service Creator Studio", desc: "Manage offerings, pricing, availability, and cover images." },
      { title: "Growth Analytics", desc: "Track weekly bookings, demo revenue, and ratings." }
    ]
  },
  admin: {
    eyebrow: "PLATFORM CONTROL WORLD",
    headline: "ServeEase Control",
    accent: "Tower.",
    lead: "Oversee provider identity verifications, approve services, moderate reviews, and audit platform activity.",
    highlights: [
      { title: "SVPI Trust Control", desc: "Approve provider profiles and issue unique Provider IDs." },
      { title: "Service Review Lab", desc: "Separate approval queue for individual service listings." },
      { title: "Activity Ledger", desc: "Full audit trail of every administrative action." }
    ]
  }
};

const CUSTOMER_STEPS = ["Personal", "Contact", "Address", "Account"];
const PROVIDER_STEPS = ["Personal", "Business", "Category", "Location", "Profile", "Account"];

export default function AuthPage({ mode = "login" }) {
  const register = mode === "register";
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useApp();

  const initialRole = params.get("role");
  const validInitial = register
    ? initialRole === "provider" ? "provider" : "customer"
    : ["customer", "provider", "admin"].includes(initialRole) ? initialRole : "customer";

  const [role, setRole] = useState(validInitial);
  const [regStep, setRegStep] = useState(1);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [category, setCategory] = useState("plumbing");
  const [experience, setExperience] = useState("3 years");
  const [bio, setBio] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [forgotMode, setForgotMode] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const stepLabels = role === "provider" ? PROVIDER_STEPS : CUSTOMER_STEPS;
  const totalSteps = stepLabels.length;

  useEffect(() => {
    if (register && role === "admin") setRole("customer");
    setRegStep(1);
    setError("");
  }, [register, role]);

  const validateCurrentStep = () => {
    setError("");
    if (role === "customer") {
      if (regStep === 1 && name.trim().length < 2) return setError("Please enter your full name."), false;
      if (regStep === 2 && (!email.includes("@") || phone.trim().length < 7)) return setError("Enter a valid email and phone number."), false;
      if (regStep === 3 && location.trim().length < 2) return setError("Please enter your address or area."), false;
    } else {
      if (regStep === 1 && (name.trim().length < 2 || !email.includes("@") || phone.trim().length < 7)) {
        return setError("Enter your name, valid email, and phone number."), false;
      }
      if (regStep === 2 && businessName.trim().length < 2) return setError("Please enter your business or service name."), false;
      if (regStep === 4 && location.trim().length < 2) return setError("Please enter your service location."), false;
    }
    return true;
  };

  const nextStep = () => {
    if (!validateCurrentStep()) return;
    setRegStep((s) => Math.min(totalSteps, s + 1));
  };

  const submit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.includes("@") || password.length < 6) {
      setError("Enter a valid email and a password with at least 6 characters.");
      return;
    }

    if (register && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const targetRole = register && role === "admin" ? "customer" : role;
      const user = {
        id: `user-${Date.now()}`,
        name: name.trim() || (targetRole === "admin" ? "ServeEase Admin" : email.split("@")[0]),
        email: email.trim(),
        phone: phone.trim() || "+91 98400 12345",
        location: location.trim() || "Chennai, Tamil Nadu",
        role: targetRole,
        remember,
        ...(targetRole === "provider"
          ? {
              providerId: `prov-${Date.now()}`,
              businessName: businessName.trim() || `${name.trim()} Services`,
              title: businessName.trim() || "Local Service Specialist",
              category,
              experience,
              bio: bio.trim() || "Dedicated local service professional."
            }
          : {})
      };

      login(user);
      setLoading(false);
      navigate(`/${user.role}`);
    }, 380);
  };

  const quickDemoLogin = (demoRole) => {
    const presets = {
      customer: { id: "cust-demo-1", name: "Demo Customer", email: "customer@serveease.demo", role: "customer" },
      provider: { id: "prov-demo-1", name: "Arun Kumar", email: "provider@serveease.demo", role: "provider", providerId: "p1" },
      admin: { id: "admin-demo-1", name: "ServeEase Admin", email: "admin@serveease.demo", role: "admin" }
    };
    login(presets[demoRole]);
    navigate(`/${demoRole}`);
  };

  const roleOptions = register ? REGISTER_ROLES : LOGIN_ROLES;
  const story = ROLE_STORIES[role] || ROLE_STORIES.customer;

  return (
    <div className={`auth-v2-shell auth-theme-${role}`}>
      <div className="auth-v2-bg" />
      <FloatingParticles count={12} />

      <header className="auth-v2-topbar">
        <Logo />
        <Link to="/" className="auth-v2-back">
          <ArrowLeft size={16} /> Back to home
        </Link>
      </header>

      <div className="auth-v2-container">
        <motion.section
          key={role}
          className="auth-v2-showcase"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow live-eyebrow">
            <span className="live-pulse-dot" />
            <Sparkles size={14} /> {story.eyebrow}
          </span>
          <h1>
            {story.headline}{" "}
            <span className="gradient-text shimmer-text">{story.accent}</span>
          </h1>
          <p className="muted auth-v2-lead">{story.lead}</p>

          <div className="auth-v2-highlights">
            {story.highlights.map((item) => (
              <div key={item.title} className="auth-v2-highlight-item">
                <span className="auth-v2-check"><CheckCircle2 size={17} /></span>
                <div>
                  <strong>{item.title}</strong>
                  <small className="muted">{item.desc}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="auth-v2-demo-strip panel">
            <div className="demo-quick-title"><Zap size={14} /> One-Click Demo Portals</div>
            <div className="demo-quick-buttons">
              <button type="button" className="demo-pill" onClick={() => quickDemoLogin("customer")}>Customer Demo</button>
              <button type="button" className="demo-pill" onClick={() => quickDemoLogin("provider")}>Provider Demo</button>
              <button type="button" className="demo-pill demo-pill-gold" onClick={() => quickDemoLogin("admin")}>Admin Portal</button>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="auth-v2-card panel"
          initial={{ opacity: 0, y: 22, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="auth-v2-card-head">
            <span className="section-topline" style={{ marginBottom: 8 }}>
              {register ? `STEP ${regStep} OF ${totalSteps} · ${stepLabels[regStep - 1].toUpperCase()}` : role === "admin" ? "ADMIN COMMAND" : "IDENTITY GATEWAY"}
            </span>
            <h2>{register ? `Create ${role} account` : role === "admin" ? "Admin Portal Sign In" : "Sign in to ServeEase"}</h2>
            <p className="muted">
              {register
                ? "Select Customer or Service Provider. (Public Admin registration is disabled.)"
                : "Choose your workspace role and enter your credentials."}
            </p>
          </div>

          <div className="auth-v2-segmented" role="tablist">
            {roleOptions.map((item) => {
              const Icon = item.icon;
              const active = role === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`auth-v2-seg-btn ${active ? "active" : ""}`}
                  onClick={() => setRole(item.id)}
                >
                  {active && (
                    <motion.span
                      layoutId="authSegPill"
                      className="auth-v2-seg-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="auth-v2-seg-label"><Icon size={15} /> {item.label}</span>
                </button>
              );
            })}
          </div>

          {register && (
            <div className="reg-progress-wrap">
              <div className="reg-progress-bar">
                <motion.div
                  className="reg-progress-fill"
                  animate={{ width: `${(regStep / totalSteps) * 100}%` }}
                  transition={{ duration: 0.35 }}
                />
              </div>
              <div className="reg-step-dots">
                {stepLabels.map((lbl, idx) => (
                  <span key={lbl} className={regStep >= idx + 1 ? "active" : ""}>
                    {idx + 1}. {lbl}
                  </span>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={submit} className="auth-v2-form">
            {!register ? (
              <>
                <label className="auth-v2-field">
                  <span>Email address</span>
                  <div className="input-with-icon">
                    <Mail size={16} />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={role === "admin" ? "admin@serveease.demo" : "you@example.com"} required />
                  </div>
                </label>

                <label className="auth-v2-field">
                  <span>Password</span>
                  <div className="input-with-icon">
                    <Lock size={16} />
                    <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 6 characters" required />
                    <button type="button" className="eye-toggle-btn" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password">
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </label>

                <div className="auth-v2-row-meta">
                  <label className="auth-v2-remember">
                    <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                    <span>Keep me signed in (demo)</span>
                  </label>
                  <button type="button" className="forgot-link-btn" onClick={() => { setForgotMode(true); setResetSent(false); }}>
                    Forgot password?
                  </button>
                </div>

                {error && <p className="form-error" style={{ margin: 0 }}>{error}</p>}
                <motion.button className="btn btn-primary auth-v2-submit" type="submit" disabled={loading} whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }}>
                  {loading ? <><Clock size={17} className="spin-icon" /> Signing in...</> : <>Sign in as {role} <ArrowRight size={17} /></>}
                </motion.button>
              </>
            ) : (
              <>
                <AnimatePresence mode="wait">
                  {role === "customer" && regStep === 1 && (
                    <motion.div key="c1" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} className="auth-v2-reg-fields">
                      <label className="auth-v2-field"><span>Full name</span><div className="input-with-icon"><UserRound size={16} /><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name" required /></div></label>
                    </motion.div>
                  )}
                  {role === "customer" && regStep === 2 && (
                    <motion.div key="c2" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} className="auth-v2-reg-fields">
                      <label className="auth-v2-field"><span>Email address</span><div className="input-with-icon"><Mail size={16} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></div></label>
                      <label className="auth-v2-field"><span>Phone number</span><div className="input-with-icon"><Phone size={16} /><input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98400 00000" required /></div></label>
                    </motion.div>
                  )}
                  {role === "customer" && regStep === 3 && (
                    <motion.div key="c3" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} className="auth-v2-reg-fields">
                      <label className="auth-v2-field"><span>Home Address / Area</span><div className="input-with-icon"><MapPin size={16} /><input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g., Anna Nagar, Chennai" required /></div></label>
                    </motion.div>
                  )}

                  {role === "provider" && regStep === 1 && (
                    <motion.div key="p1" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} className="auth-v2-reg-fields">
                      <label className="auth-v2-field"><span>Full name</span><div className="input-with-icon"><UserRound size={16} /><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" required /></div></label>
                      <label className="auth-v2-field"><span>Email address</span><div className="input-with-icon"><Mail size={16} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@business.com" required /></div></label>
                      <label className="auth-v2-field"><span>Phone number</span><div className="input-with-icon"><Phone size={16} /><input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98400 00000" required /></div></label>
                    </motion.div>
                  )}
                  {role === "provider" && regStep === 2 && (
                    <motion.div key="p2" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} className="auth-v2-reg-fields">
                      <label className="auth-v2-field"><span>Business / Service Name</span><div className="input-with-icon"><BriefcaseBusiness size={16} /><input value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="e.g., Spark Electricals" required /></div></label>
                    </motion.div>
                  )}
                  {role === "provider" && regStep === 3 && (
                    <motion.div key="p3" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} className="auth-v2-reg-fields">
                      <label className="auth-v2-field">
                        <span>Primary Service Category</span>
                        <select className="auth-v2-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                      </label>
                    </motion.div>
                  )}
                  {role === "provider" && regStep === 4 && (
                    <motion.div key="p4" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} className="auth-v2-reg-fields">
                      <label className="auth-v2-field"><span>Service Area / Location</span><div className="input-with-icon"><MapPin size={16} /><input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g., Velachery, Chennai" required /></div></label>
                    </motion.div>
                  )}
                  {role === "provider" && regStep === 5 && (
                    <motion.div key="p5" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} className="auth-v2-reg-fields">
                      <label className="auth-v2-field"><span>Years of Experience</span><input className="auth-v2-select" value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="e.g., 5 years" /></label>
                      <label className="auth-v2-field"><span>Short Professional Description</span><textarea className="auth-v2-textarea" rows={2} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Describe your expertise..." /></label>
                    </motion.div>
                  )}

                  {regStep === totalSteps && (
                    <motion.div key="final" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} className="auth-v2-reg-fields">
                      <label className="auth-v2-field">
                        <span>Create Password</span>
                        <div className="input-with-icon">
                          <Lock size={16} />
                          <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 6 characters" required />
                          <button type="button" className="eye-toggle-btn" onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </label>
                      <label className="auth-v2-field">
                        <span>Confirm Password</span>
                        <div className="input-with-icon">
                          <Lock size={16} />
                          <input type={showPassword ? "text" : "password"} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter password" required />
                        </div>
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>

                {error && <p className="form-error" style={{ margin: 0 }}>{error}</p>}

                <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                  {regStep > 1 && (
                    <button type="button" className="btn btn-outline" onClick={() => { setError(""); setRegStep((s) => s - 1); }}>
                      Back
                    </button>
                  )}
                  {regStep < totalSteps ? (
                    <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={nextStep}>
                      Continue →
                    </button>
                  ) : (
                    <motion.button className="btn btn-primary auth-v2-submit" style={{ marginTop: 0 }} type="submit" disabled={loading} whileTap={{ scale: 0.98 }}>
                      {loading ? <><Clock size={17} className="spin-icon" /> Creating...</> : <>Complete Registration <ArrowRight size={17} /></>}
                    </motion.button>
                  )}
                </div>
              </>
            )}
          </form>

          <div className="auth-v2-mobile-demo">
            <div className="demo-quick-title"><Zap size={13} /> Instant Demo Access</div>
            <div className="demo-quick-buttons">
              <button type="button" className="demo-pill" onClick={() => quickDemoLogin("customer")}>Customer</button>
              <button type="button" className="demo-pill" onClick={() => quickDemoLogin("provider")}>Provider</button>
              <button type="button" className="demo-pill demo-pill-gold" onClick={() => quickDemoLogin("admin")}>Admin</button>
            </div>
          </div>

          <p className="auth-switch" style={{ marginBottom: 6 }}>
            {register ? "Already have an account?" : "Don't have an account yet?"}{" "}
            <Link to={register ? "/login" : "/register"}>{register ? "Sign in" : "Create account"}</Link>
          </p>
          <small className="auth-demo-note">Frontend demo authentication using localStorage.</small>
        </motion.section>
      </div>

      <AnimatePresence>
        {forgotMode && (
          <motion.div className="demo-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setForgotMode(false)}>
            <motion.div className="demo-modal panel" initial={{ scale: 0.94, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94 }} onClick={(e) => e.stopPropagation()}>
              <span className="section-topline">PASSWORD RECOVERY (DEMO)</span>
              <h3 style={{ margin: "0 0 8px" }}>Reset your password</h3>
              {resetSent ? (
                <p className="form-success">Demo reset link sent! Check your inbox or sign in with Instant Demo Access.</p>
              ) : (
                <>
                  <p className="muted" style={{ fontSize: "0.88rem", margin: "0 0 14px" }}>Enter your registered email address and we will simulate sending a password reset link.</p>
                  <div className="input-with-icon" style={{ marginBottom: 14 }}>
                    <Mail size={16} />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                  </div>
                </>
              )}
              <div style={{ display: "flex", gap: 10 }}>
                {!resetSent && <button type="button" className="btn btn-primary" onClick={() => setResetSent(true)}>Send Reset Link</button>}
                <button type="button" className="btn btn-outline" onClick={() => setForgotMode(false)}>Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
