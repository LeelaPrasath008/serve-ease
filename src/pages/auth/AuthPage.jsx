
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { Eye, EyeOff, ArrowLeft, Sparkles } from "lucide-react";
import { useApp } from "../../context/AppContext";
import Logo from "../../components/common/Logo";

export default function AuthPage({ mode = "login" }) {
  const register = mode === "register";
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useApp();

  const [role, setRole] = useState(params.get("role") || "customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.includes("@") || password.length < 6) {
      setError("Enter a valid email and a password with at least 6 characters.");
      return;
    }

    if (register && name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }

    const user = {
      id: `demo-${Date.now()}`,
      name: name.trim() || email.split("@")[0],
      email,
      role
    };

    login(user);
    navigate(`/${role}`);
  };

  return (
    <div className="auth-page">
      <div className="auth-backdrop" />
      <div className="auth-top"><Link to="/" className="back-link"><ArrowLeft size={17} /> Back to home</Link><Logo /></div>

      <div className="auth-grid">
        <motion.div className="auth-story" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
          <span className="eyebrow"><Sparkles size={15} /> WELCOME TO SERVEEASE</span>
          <h1>Make everyday<br />tasks feel <span className="gradient-text">effortless.</span></h1>
          <p className="muted">Your next great service experience starts here.</p>
          <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900" alt="Modern home interior" />
        </motion.div>

        <motion.div className="auth-card panel" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }}>
          <div className="section-topline">{register ? "CREATE YOUR ACCOUNT" : "YOUR SERVEEASE ACCOUNT"}</div>
          <h2>{register ? "Join ServeEase." : "Welcome back."}</h2>
          <p className="muted">{register ? "Start your next chapter with us." : "Sign in to continue to your workspace."}</p>

          <form onSubmit={submit}>
            {register && <label>Full name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" required /></label>}
            <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></label>
            <label>Password
              <div className="password-field">
                <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword ? <EyeOff /> : <Eye />}</button>
              </div>
            </label>

            {register && <label>Choose your account type
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="customer">Customer</option>
                <option value="provider">Service Provider</option>
              </select>
            </label>}

            {error && <p className="form-error">{error}</p>}
            <button className="btn btn-primary auth-submit" type="submit">{register ? "Create account" : "Login to workspace"} →</button>
          </form>

          <p className="auth-switch">{register ? "Already have an account?" : "New to ServeEase?"} <Link to={register ? "/login" : "/register"}>{register ? "Log in" : "Create an account"}</Link></p>
          <small className="auth-demo-note">Demo authentication only. Connect a secure backend before production use.</small>
        </motion.div>
      </div>
    </div>
  );
}
