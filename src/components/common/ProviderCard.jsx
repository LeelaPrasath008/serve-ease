
import { Link } from "react-router-dom";
import { Star, MapPin, BriefcaseBusiness, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export default function ProviderCard({ provider }) {
  return (
    <motion.article
      className="provider-card panel"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
    >
      <div className="provider-image">
        <img src={provider.image} alt={provider.name} />
        <span className="available-pill">Available</span>
      </div>

      <div className="provider-card-body">
        <div className="provider-title-row">
          <div>
            <h3>{provider.name}</h3>
            <p className="muted">{provider.title}</p>
          </div>
          <span className="rating"><Star size={14} fill="currentColor" /> {provider.rating}</span>
        </div>

        <div className="provider-meta">
          <span><MapPin size={15} />{provider.location}</span>
          <span><BriefcaseBusiness size={15} />{provider.experience}</span>
        </div>

        <div className="provider-card-bottom">
          <div>
            <small className="muted">Starting from</small>
            <strong>₹{provider.price}</strong>
          </div>
          <Link className="icon-button" to={`/customer/providers/${provider.id}`}>
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
