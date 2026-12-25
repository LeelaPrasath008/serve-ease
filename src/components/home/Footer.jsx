
import { Link } from "react-router-dom";
import Logo from "../common/Logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="muted footer-about">Every service. One seamless experience. Discover local professionals and make everyday life easier.</p>
        </div>
        <div><h4>Explore</h4><a href="#services">Services</a><a href="#how-it-works">How it works</a><a href="#providers">Providers</a></div>
        <div><h4>Account</h4><Link to="/login">Login</Link><Link to="/register">Register</Link><Link to="/register?role=provider">Become a provider</Link></div>
        <div><h4>ServeEase</h4><a href="#about">About us</a><a href="#services">Our services</a><a href="mailto:hello@serveease.example">Contact</a></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 ServeEase. Demo project.</span><span>Built for better everyday living.</span></div>
    </footer>
  );
}
