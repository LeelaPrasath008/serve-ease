import { Link } from "react-router-dom";
import { Star, MapPin, BriefcaseBusiness, ArrowUpRight, Heart } from "lucide-react";
import { motion } from "motion/react";
import { useApp } from "../../context/AppContext";
import VerifiedBadge from "./VerifiedBadge";

export default function ProviderCard({ provider }) {
  const { favourites, toggleFavourite, getProviderIdentity } = useApp();
  const isFav = favourites?.includes(provider.id);
  const identity = getProviderIdentity(provider.providerId || provider.providerName || provider.name);
  const isVerified = identity?.verificationStatus === "Verified" && Boolean(identity?.verifiedProviderId);

  return (
    <motion.article
      className="provider-card panel"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
    >
      <div className="provider-image">
        <img src={provider.image} alt={provider.title || provider.name} />
        {isVerified && (
          <div style={{ position: "absolute", top: 12, left: 12, zIndex: 2 }}>
            <VerifiedBadge verified={true} size="sm" />
          </div>
        )}
        <button
          type="button"
          className={`fav-icon-btn ${isFav ? "fav-active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            toggleFavourite(provider.id);
          }}
          aria-label="Toggle favourite"
          title={isFav ? "Remove from favourites" : "Add to favourites"}
        >
          <Heart size={16} fill={isFav ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="provider-card-body">
        <div className="provider-title-row">
          <div>
            <h3>{provider.title || provider.serviceName}</h3>
            <p className="muted">
              {provider.providerName || provider.name}
              {isVerified && (
                <Link
                  to={`/provider-profile/${identity.verifiedProviderId}`}
                  className="gold"
                  style={{ marginLeft: 6, fontSize: "0.74rem", fontWeight: 700 }}
                >
                  ({identity.verifiedProviderId})
                </Link>
              )}
            </p>
          </div>
          <span className="rating">
            <Star size={14} fill="currentColor" /> {provider.rating || "5.0"}
          </span>
        </div>

        <div className="provider-meta">
          <span><MapPin size={15} /> {provider.location}</span>
          <span><BriefcaseBusiness size={15} /> {provider.experience}</span>
        </div>

        <div className="provider-card-bottom">
          <div>
            <small className="muted">Starting from</small>
            <strong>₹{provider.price}</strong>
          </div>
          <Link className="icon-button" to={`/customer/providers/${provider.id}`} title="View details & book">
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
