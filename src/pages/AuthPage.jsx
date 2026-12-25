import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck, Sparkles } from "lucide-react";
import "../Auth.css";

const roleOptions = [
  { value: "customer", label: "Customer", detail: "Book trusted home services" },
  { value: "provider", label: "Service provider", detail: "Manage services and requests" },
  { value: "admin", label: "Administrator", detail: "Manage the ServeEase platform" },
];

export default function AuthPage({ mode = "login" }) {
  const isRegister = mode === "register";
  const params = new URLSearchParams(window.location.search);
  const [role, setRole] = useState(params.get("role") || "customer");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    // Frontend demonstration only: real authentication must be connected to the backend.
    if (!email.trim() || !password.trim() || (isRegister && !name.trim())) {
      setNotice("Please complete all required fields.");
      return;
    }
    sessionStorage.setItem("serveease-demo-user", JSON.stringify({ name: name || email.split("@")[0], email, role }));
    window.location.href = `/${role}`;
  }

  return (
    <main className="auth-page">
      <div className="auth-backdrop" />
      <a className="auth-brand" href="/">
        <span className="auth-brand-mark">S</span>
        <span>Serve<span>Ease.</span></span>
      </a>
      <a className="auth-back-link" href="/"><ArrowLeft size={16}/> Back to website</a>

      <div className="auth-layout">
        <motion.section className="auth-story" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7 }}>
          <span className="auth-eyebrow"><Sparkles size={14}/> THE ART OF EASY LIVING</span>
          <h1>{isRegister ? <>A better way<br/>to <em>get things done.</em></> : <>Welcome to<br/><em>easier living.</em></>}</h1>
          <p>One thoughtful platform connecting homes with trusted local professionals.</p>
          <div className="auth-trust"><ShieldCheck size={18}/> A seamless experience, built around trust.</div>
          <div className="auth-orbit auth-orbit-one"/><div className="auth-orbit auth-orbit-two"/>
        </motion.section>

        <motion.section className="auth-card" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .12 }}>
          <div className="auth-card-heading">
            <span>{isRegister ? "CREATE YOUR ACCOUNT" : "YOUR SERVEEASE ACCOUNT"}</span>
            <h2>{isRegister ? "Get started" : "Sign in"}</h2>
            <p>{isRegister ? "A few details and you're ready to go." : "Enter your details to continue to your workspace."}</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <label className="auth-field-label">I am joining as</label>
            <div className="auth-role-options">
              {roleOptions.map(option => (
                <button type="button" key={option.value} className={`auth-role-option ${role === option.value ? "selected" : ""}`} onClick={() => setRole(option.value)}>
                  <span className="auth-role-radio"/><span><b>{option.label}</b><small>{option.detail}</small></span>
                </button>
              ))}
            </div>

            {isRegister && <label className="auth-input-wrap"><span>Full name</span><input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your full name" autoComplete="name" required/></label>}
            <label className="auth-input-wrap"><span>Email address</span><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required/></label>
            <label className="auth-input-wrap"><span>Password</span><div className="auth-password"><input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" autoComplete={isRegister ? "new-password" : "current-password"} required/><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></div></label>
            {notice && <p className="auth-notice">{notice}</p>}
            <button className="auth-submit" type="submit">{isRegister ? "Create account" : "Sign in to workspace"} <ArrowRight size={17}/></button>
          </form>
          <p className="auth-switch">{isRegister ? "Already have an account?" : "New to ServeEase?"} <a href={isRegister ? "/login" : "/register"}>{isRegister ? "Log in" : "Create an account"}</a></p>
          <p className="auth-demo-note">Demo frontend: submitting opens the selected workspace. Backend authentication is not connected yet.</p>
        </motion.section>
      </div>
      <footer className="auth-footer">© 2026 SERVEEASE <span>·</span> EVERY SERVICE. ONE SEAMLESS EXPERIENCE.</footer>
    </main>
  );
}
