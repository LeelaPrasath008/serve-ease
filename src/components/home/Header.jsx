import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ArrowUpRight, ShieldCheck } from "lucide-react";
import Logo from "../common/Logo";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? "main-nav nav-open" : "main-nav"}>
          <a href="#services" onClick={() => setOpen(false)}>Services</a>
          <a href="#how-it-works" onClick={() => setOpen(false)}>How it works</a>
          <a href="#providers" onClick={() => setOpen(false)}>Our providers</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <Link to="/verify-id" onClick={() => setOpen(false)}>Verify ID</Link>
          <Link to="/login?role=admin" className="nav-admin-link" onClick={() => setOpen(false)}>
            <ShieldCheck size={15} /> Admin Portal
          </Link>
          <Link to="/login" className="nav-login" onClick={() => setOpen(false)}>Log in</Link>
          <Link to="/register" className="btn btn-primary nav-cta" onClick={() => setOpen(false)}>
            Register <ArrowUpRight size={17} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
