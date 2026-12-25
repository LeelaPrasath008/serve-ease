
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function Logo({ light = false }) {
  return (
    <Link to="/" className={`brand ${light ? "brand-light" : ""}`}>
      <span className="brand-mark"><Sparkles size={21} /></span>
      <span>SERVE<span>EASE</span></span>
    </Link>
  );
}
