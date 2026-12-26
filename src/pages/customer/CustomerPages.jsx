import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Search, Star, MapPin, ArrowRight, CalendarDays, Clock,
  CheckCircle2, Heart, ShieldCheck, X, MessageSquare, Save, Bell, Sparkles, Pencil, Trash2, AlertTriangle
} from "lucide-react";
import { categories } from "../../data/providers";
import { useApp } from "../../context/AppContext";
import ProviderCard from "../../components/common/ProviderCard";
import VerifiedBadge from "../../components/common/VerifiedBadge";
import {
  AnimatedCounter, SpotlightCard, StaggerGrid, StaggerItem, FloatingParticles
} from "../../components/common/MotionPrimitives";

function PageHeading({ eyebrow, title, description }) {
  return (
    <motion.div className="page-heading" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
      <span className="section-topline">{eyebrow}</span>
      <h1>{title}</h1>
      <p className="muted">{description}</p>
    </motion.div>
  );
}

function Stat({ label, value, icon }) {
  return (
    <SpotlightCard className="stat-card">
      <div className="stat-card-inner">
        <span className="stat-icon-box">{icon}</span>
        <div>
          <strong><AnimatedCounter value={value} /></strong>
          <small>{label}</small>
        </div>
      </div>
    </SpotlightCard>
  );
}

function EmptyState({ text }) {
  return <div className="empty-state panel">{text}</div>;
}

const TIMELINE_STEPS = ["Requested", "Accepted", "In Progress", "Completed"];

function BookingTimeline({ status }) {
  if (status === "Cancelled" || status === "Rejected") {
    return <div className="timeline-cancelled"><X size={15} /> Booking {status}</div>;
  }
  const activeIdx = TIMELINE_STEPS.indexOf(status);
  return (
    <div className="booking-timeline">
      {TIMELINE_STEPS.map((step, idx) => {
        const done = idx <= activeIdx;
        const isCurrent = idx === activeIdx && status !== "Completed";
        return (
          <div key={step} className={`timeline-step ${done ? "timeline-done" : ""} ${isCurrent ? "timeline-current" : ""}`}>
            <span className="timeline-dot">{done ? "✓" : idx + 1}</span>
            <small>{step}</small>
          </div>
        );
      })}
    </div>
  );
}

export function CustomerDashboard() {
  const { user, bookings, approvedServices, notifications, favourites } = useApp();
  const mine = bookings.filter((b) => b.customer === (user?.name || "Demo Customer") || user?.role === "customer");
  const next = mine.find((b) => ["Requested", "Accepted", "In Progress"].includes(b.status));
  const custNotifs = notifications.filter((n) => n.role === "customer").slice(0, 3);

  return (
    <>
      <PageHeading
        eyebrow="CUSTOMER WORKSPACE"
        title={`Good day, ${user?.name || "there"}.`}
        description="Browse Admin-verified local services, track live bookings, and share reviews."
      />

      <motion.div className="welcome-banner panel banner-customer" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
        <FloatingParticles count={8} />
        <div style={{ position: "relative", zIndex: 2 }}>
          <span className="section-topline"><Sparkles size={13} style={{ display: "inline", marginRight: 5 }} />MAKE LIFE EASIER</span>
          <h2>What can we help you with today?</h2>
          <p>All {approvedServices.length} listed services are Admin-verified for quality and reliability.</p>
          <Link to="/customer/discover" className="btn btn-primary">Explore verified services <ArrowRight size={17} /></Link>
        </div>
        <div className="welcome-art">✦</div>
      </motion.div>

      <StaggerGrid className="stats-grid">
        <StaggerItem><Stat label="Total bookings" value={mine.length} icon={<CalendarDays />} /></StaggerItem>
        <StaggerItem><Stat label="Pending / Active" value={mine.filter((b) => ["Requested", "Accepted", "In Progress"].includes(b.status)).length} icon={<Clock />} /></StaggerItem>
        <StaggerItem><Stat label="Completed jobs" value={mine.filter((b) => b.status === "Completed").length} icon={<CheckCircle2 />} /></StaggerItem>
        <StaggerItem><Stat label="Saved favourites" value={favourites.length} icon={<Heart />} /></StaggerItem>
      </StaggerGrid>

      <div className="content-heading">
        <h2>Upcoming booking</h2>
        <Link to="/customer/bookings">View all bookings →</Link>
      </div>
      {next ? (
        <SpotlightCard className="booking-card" style={{ padding: 20 }}>
          <div style={{ display: "grid", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <div>
                <strong>{next.service}</strong>
                <p className="muted" style={{ margin: "4px 0" }}>
                  Provider: {next.provider} · {next.date} at {next.time} · ₹{next.price}
                </p>
                <small className="muted">{next.description}</small>
              </div>
              <span className={`status-pill status-${next.status.toLowerCase().replace(" ", "-")}`}>{next.status}</span>
            </div>
            <BookingTimeline status={next.status} />
          </div>
        </SpotlightCard>
      ) : (
        <EmptyState text="No upcoming bookings yet. Explore verified services to book your first job." />
      )}

      {custNotifs.length > 0 && (
        <>
          <div className="content-heading"><h2>Recent notifications</h2></div>
          <div className="panel" style={{ padding: 18, display: "grid", gap: 10 }}>
            {custNotifs.map((n) => (
              <div key={n.id} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Bell size={16} className="gold" />
                <span style={{ flex: 1 }}>{n.message}</span>
                <small className="muted">{n.time}</small>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="content-heading">
        <h2>Recommended verified services</h2>
        <Link to="/customer/discover">Browse all →</Link>
      </div>
      <StaggerGrid className="providers-grid" style={{ marginBottom: 28 }}>
        {approvedServices.slice(0, 3).map((p) => (
          <StaggerItem key={p.id}><ProviderCard provider={p} /></StaggerItem>
        ))}
      </StaggerGrid>

      <div className="content-heading">
        <h2>Popular categories</h2>
        <Link to="/customer/discover">Explore all →</Link>
      </div>
      <StaggerGrid className="quick-category-grid">
        {categories.slice(0, 6).map((c) => (
          <StaggerItem key={c.id}>
            <Link to={`/customer/discover?category=${c.id}`} className="quick-category panel">
              <span>{c.name}</span>
              <ArrowRight size={17} />
            </Link>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </>
  );
}

export function DiscoverServices() {
  const { approvedServices, recentSearches, addRecentSearch } = useApp();
  const [params] = useSearchParams();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(params.get("category") || "all");
  const [locationFilter, setLocationFilter] = useState("");
  const [maxPrice, setMaxPrice] = useState("all");
  const [minRating, setMinRating] = useState("all");
  const [sort, setSort] = useState("recommended");

  const filtered = useMemo(() => {
    let list = approvedServices.filter((p) => {
      const matchesCat = category === "all" || p.category === category;
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        (p.title || "").toLowerCase().includes(q) ||
        (p.name || "").toLowerCase().includes(q) ||
        (p.providerName || "").toLowerCase().includes(q) ||
        (p.location || "").toLowerCase().includes(q);
      const matchesLoc = !locationFilter || (p.location || "").toLowerCase().includes(locationFilter.toLowerCase());
      const matchesPrice = maxPrice === "all" || Number(p.price) <= Number(maxPrice);
      const matchesRating = minRating === "all" || Number(p.rating || 5) >= Number(minRating);
      return matchesCat && matchesQuery && matchesLoc && matchesPrice && matchesRating;
    });

    if (sort === "price-low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return list;
  }, [approvedServices, category, query, locationFilter, maxPrice, minRating, sort]);

  return (
    <>
      <PageHeading
        eyebrow="ADMIN-VERIFIED MARKETPLACE"
        title="Discover local services."
        description="Only services verified and approved by ServeEase Admin are shown here."
      />

      <div className="discover-toolbar panel" style={{ flexWrap: "wrap" }}>
        <div className="search-box" style={{ flex: "1 1 220px" }}>
          <Search size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onBlur={() => addRecentSearch(query)}
            placeholder="Search by service or provider..."
          />
        </div>
        <input
          className="filter-input-sm"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          placeholder="Filter by area (e.g. Adyar)"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All categories</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}>
          <option value="all">Any price</option>
          <option value="500">Under ₹500</option>
          <option value="800">Under ₹800</option>
          <option value="1200">Under ₹1,200</option>
        </select>
        <select value={minRating} onChange={(e) => setMinRating(e.target.value)}>
          <option value="all">Any rating</option>
          <option value="4.8">4.8★ & above</option>
          <option value="4.5">4.5★ & above</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="recommended">Recommended</option>
          <option value="rating">Highest rated</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {recentSearches.length > 0 && (
        <div className="recent-searches-row">
          <small className="muted">Recent searches:</small>
          {recentSearches.map((term) => (
            <button key={term} type="button" className="recent-chip" onClick={() => setQuery(term)}>
              {term}
            </button>
          ))}
        </div>
      )}

      {filtered.length ? (
        <StaggerGrid className="providers-grid">
          {filtered.map((p) => (
            <StaggerItem key={p.id}><ProviderCard provider={p} /></StaggerItem>
          ))}
        </StaggerGrid>
      ) : (
        <EmptyState text="No approved services match your current search or filter." />
      )}
    </>
  );
}

export function ProviderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { approvedServices, reviews, user, addBooking, favourites, toggleFavourite, getProviderIdentity } = useApp();
  const service = approvedServices.find((s) => s.id === id) || approvedServices[0];

  const [date, setDate] = useState("2026-12-29");
  const [time, setTime] = useState("10:00 AM");
  const [serviceLocation, setServiceLocation] = useState(user?.location || "Anna Nagar, Chennai");
  const [description, setDescription] = useState("");
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [step, setStep] = useState(1);

  if (!service) return <EmptyState text="Service not found or pending Admin approval." />;

  const serviceReviews = reviews.filter((r) => r.serviceId === service.id || r.providerId === service.providerId);
  const isFav = favourites.includes(service.id);
  const provIdentity = getProviderIdentity(service.providerId || service.providerName || service.name);
  const isProvVerified = provIdentity?.verificationStatus === "Verified" && Boolean(provIdentity?.verifiedProviderId);

  const handleBook = (e) => {
    e.preventDefault();
    const created = addBooking({
      customer: user?.name || "Demo Customer",
      providerId: service.providerId || service.id,
      provider: service.providerName || service.name,
      serviceId: service.id,
      service: service.title || service.serviceName,
      date,
      time,
      location: serviceLocation,
      price: service.price,
      description: description.trim() || "Standard service visit"
    });
    setConfirmedBooking(created);
  };

  return (
    <>
      <PageHeading
        eyebrow="VERIFIED SERVICE DETAILS"
        title={service.title || service.name}
        description={`Provided by ${service.providerName || service.name} · ${service.location}`}
      />

      <div className="details-layout">
        <div className="panel" style={{ padding: 24 }}>
          <motion.img
            src={service.image}
            alt={service.title}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ width: "100%", height: 280, objectFit: "cover", borderRadius: 14, marginBottom: 18 }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <h2 style={{ margin: 0 }}>{service.providerName || service.name}</h2>
                <VerifiedBadge verified={isProvVerified} size="sm" />
                {isProvVerified && (
                  <Link to={`/provider-profile/${provIdentity.verifiedProviderId}`} className="digital-id-chip chip-gold">
                    {provIdentity.verifiedProviderId}
                  </Link>
                )}
              </div>
              <p className="muted" style={{ margin: "4px 0" }}>
                <MapPin size={15} style={{ display: "inline" }} /> {service.location} · {service.experience} experience
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span className="rating"><Star size={15} fill="currentColor" /> {service.rating} ({service.reviews} reviews)</span>
              <motion.button whileTap={{ scale: 0.94 }} type="button" className="btn btn-outline" onClick={() => toggleFavourite(service.id)}>
                <Heart size={16} fill={isFav ? "currentColor" : "none"} /> {isFav ? "Saved" : "Save"}
              </motion.button>
            </div>
          </div>

          <p style={{ marginTop: 16, lineHeight: 1.65 }}>{service.about}</p>

          <div className="skills-row">
            {(service.skills || []).map((sk) => <span key={sk} className="skill-pill">{sk}</span>)}
          </div>

          <div style={{ marginTop: 28 }}>
            <h3>Customer Reviews ({serviceReviews.length})</h3>
            {serviceReviews.length ? (
              <div style={{ display: "grid", gap: 12 }}>
                {serviceReviews.map((rev) => (
                  <div key={rev.id} className="review-item">
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <strong>{rev.customerName}</strong>
                      <span className="gold">{"★".repeat(rev.rating)}{"☆".repeat(5 - rev.rating)}</span>
                    </div>
                    <p style={{ margin: "6px 0" }}>{rev.comment}</p>
                    <small className="muted">{rev.createdAt}</small>
                  </div>
                ))}
              </div>
            ) : (
              <p className="muted">No customer reviews yet for this service.</p>
            )}
          </div>
        </div>

        <SpotlightCard style={{ padding: 24, alignSelf: "start" }}>
          {confirmedBooking ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="confirmation-box">
              <CheckCircle2 size={46} style={{ color: "var(--emerald-bright)", marginBottom: 10 }} />
              <span className="section-topline">BOOKING CONFIRMED</span>
              <h2 style={{ margin: "6px 0" }}>Request #{confirmedBooking.id}</h2>
              <p className="muted">
                Your booking for <strong>{confirmedBooking.service}</strong> with <strong>{confirmedBooking.provider}</strong> on{" "}
                <strong>{confirmedBooking.date}</strong> at <strong>{confirmedBooking.time}</strong> has been sent.
              </p>
              <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
                <button type="button" className="btn btn-primary" onClick={() => navigate("/customer/bookings")}>
                  Track in My Bookings →
                </button>
                <button type="button" className="btn btn-outline" onClick={() => setConfirmedBooking(null)}>
                  Book Another
                </button>
              </div>
            </motion.div>
          ) : (
            <>
              <span className="section-topline">5-STEP SMART BOOKING</span>
              <h2 style={{ margin: "4px 0 12px" }}>₹{service.price} <small className="muted" style={{ fontSize: "0.9rem" }}>/ visit</small></h2>

              <div className="wizard-steps-bar">
                {["Service", "Date", "Location", "Notes", "Confirm"].map((lbl, idx) => {
                  const num = idx + 1;
                  return (
                    <button
                      key={lbl}
                      type="button"
                      className={`wizard-step-pill ${step === num ? "active" : step > num ? "done" : ""}`}
                      onClick={() => setStep(num)}
                    >
                      <span>{step > num ? "✓" : num}</span>
                      <small>{lbl}</small>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleBook} className="stacked-form" style={{ marginTop: 14 }}>
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div key="s1" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} className="wizard-pane">
                      <div className="wizard-summary-box">
                        <strong>{service.title || service.serviceName}</strong>
                        <p className="muted" style={{ margin: "4px 0" }}>Provider: {service.providerName || service.name}</p>
                        <small className="gold">Verified Service · ₹{service.price} base visit</small>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="s2" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} className="wizard-pane">
                      <label>Preferred Date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></label>
                      <label>
                        Preferred Time Slot
                        <select value={time} onChange={(e) => setTime(e.target.value)}>
                          <option>09:00 AM</option>
                          <option>10:00 AM</option>
                          <option>12:00 PM</option>
                          <option>02:00 PM</option>
                          <option>04:00 PM</option>
                          <option>06:00 PM</option>
                        </select>
                      </label>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div key="s3" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} className="wizard-pane">
                      <label>
                        Service Location / Address
                        <input value={serviceLocation} onChange={(e) => setServiceLocation(e.target.value)} placeholder="Enter full service address" required />
                      </label>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div key="s4" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} className="wizard-pane">
                      <label>
                        Special Instructions (optional)
                        <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Gate code, specific issue, or tools needed..." />
                      </label>
                    </motion.div>
                  )}

                  {step === 5 && (
                    <motion.div key="s5" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} className="wizard-pane">
                      <div className="wizard-summary-box">
                        <strong>Review & Confirm</strong>
                        <p className="muted" style={{ margin: "6px 0" }}>{service.title} · ₹{service.price}</p>
                        <p className="muted" style={{ margin: "4px 0" }}>{date} at {time}</p>
                        <p className="muted" style={{ margin: "4px 0" }}>{serviceLocation}</p>
                        {description && <small className="muted">Note: {description}</small>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                  {step > 1 && (
                    <button type="button" className="btn btn-outline" onClick={() => setStep((s) => s - 1)}>
                      Back
                    </button>
                  )}
                  {step < 5 ? (
                    <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={() => setStep((s) => s + 1)}>
                      Continue →
                    </button>
                  ) : (
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                      Confirm Booking →
                    </motion.button>
                  )}
                </div>
              </form>
            </>
          )}
        </SpotlightCard>
      </div>
    </>
  );
}

export function MyBookings() {
  const { user, bookings, updateBooking, addReview, updateReview, deleteReview, reviews, addReport } = useApp();
  const mine = bookings.filter((b) => b.customer === (user?.name || "Demo Customer") || user?.role === "customer");

  const [statusFilter, setStatusFilter] = useState("All");
  const [reviewingId, setReviewingId] = useState(null);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reportingId, setReportingId] = useState(null);
  const [reportCategory, setReportCategory] = useState("Poor Service Quality");
  const [reportSeverity, setReportSeverity] = useState("Medium");
  const [reportDesc, setReportDesc] = useState("");

  const submitReport = (booking) => {
    if (!reportDesc.trim()) return;
    addReport({
      bookingId: booking.id,
      providerId: booking.providerId,
      providerName: booking.provider,
      category: reportCategory,
      severity: reportSeverity,
      description: reportDesc
    });
    setReportingId(null);
    setReportDesc("");
  };

  const filtered = mine.filter((b) => statusFilter === "All" || b.status === statusFilter);

  const submitReview = (booking) => {
    if (!comment.trim()) return;
    if (editingReviewId) {
      updateReview(editingReviewId, rating, comment);
    } else {
      addReview({
        bookingId: booking.id,
        serviceId: booking.serviceId || booking.providerId,
        providerId: booking.providerId,
        providerName: booking.provider,
        serviceName: booking.service,
        rating,
        comment
      });
    }
    setReviewingId(null);
    setEditingReviewId(null);
    setRating(5);
    setComment("");
  };

  const startEditReview = (bookingId, rev) => {
    setReviewingId(bookingId);
    setEditingReviewId(rev.id);
    setRating(rev.rating);
    setComment(rev.comment);
  };

  return (
    <>
      <PageHeading
        eyebrow="BOOKING HISTORY & TRACKING"
        title="My bookings."
        description="Track live progress, filter by status, cancel pending requests, and manage your reviews."
      />

      <div className="filter-pills-row">
        {["All", "Requested", "Accepted", "In Progress", "Completed", "Cancelled", "Rejected"].map((st) => (
          <button
            key={st}
            type="button"
            className={`filter-pill ${statusFilter === st ? "filter-pill-active" : ""}`}
            onClick={() => setStatusFilter(st)}
          >
            {st} ({st === "All" ? mine.length : mine.filter((b) => b.status === st).length})
          </button>
        ))}
      </div>

      {filtered.length ? (
        <StaggerGrid className="booking-list">
          {filtered.map((b) => {
            const existingRev = reviews.find((r) => r.bookingId === b.id);
            return (
              <StaggerItem key={b.id}>
                <div className="booking-card panel" style={{ flexDirection: "column", alignItems: "stretch", gap: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <strong>{b.service}</strong>
                        <small className="muted">#{b.id}</small>
                      </div>
                      <p className="muted" style={{ margin: "4px 0" }}>
                        {b.provider} · {b.date} · {b.time} · ₹{b.price}
                      </p>
                      <small className="muted">{b.description}</small>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                      <span className={`status-pill status-${b.status.toLowerCase().replace(" ", "-")}`}>{b.status}</span>
                      {["Requested", "Accepted"].includes(b.status) && (
                        <button type="button" className="action-reject" onClick={() => updateBooking(b.id, "Cancelled")}>
                          Cancel
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ padding: "6px 10px", fontSize: "0.78rem", borderColor: "rgba(255,138,138,0.4)", color: "#ff9b91" }}
                        onClick={() => setReportingId(reportingId === b.id ? null : b.id)}
                      >
                        <AlertTriangle size={13} /> Report
                      </button>
                      {b.status === "Completed" && !existingRev && (
                        <button
                          type="button"
                          className="action-accept"
                          onClick={() => {
                            setEditingReviewId(null);
                            setRating(5);
                            setComment("");
                            setReviewingId(reviewingId === b.id ? null : b.id);
                          }}
                        >
                          <MessageSquare size={14} /> Rate & Review
                        </button>
                      )}
                    </div>
                  </div>

                  <BookingTimeline status={b.status} />

                  <AnimatePresence>
                    {reportingId === b.id && (
                      <motion.div className="review-form-box" style={{ borderColor: "rgba(255,138,138,0.4)" }} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                        <strong style={{ display: "block", marginBottom: 8, color: "#ff9b91" }}>Report Provider ({b.provider}) to ServeEase Admin</strong>
                        <div className="form-two-col" style={{ marginBottom: 10 }}>
                          <select className="filter-input-sm" value={reportCategory} onChange={(e) => setReportCategory(e.target.value)}>
                            <option>Poor Service Quality</option>
                            <option>Overcharging / Pricing Dispute</option>
                            <option>Late Arrival / No-Show</option>
                            <option>Unprofessional Behaviour</option>
                            <option>Safety Concern</option>
                          </select>
                          <select className="filter-input-sm" value={reportSeverity} onChange={(e) => setReportSeverity(e.target.value)}>
                            <option value="Low">Low Severity</option>
                            <option value="Medium">Medium Severity</option>
                            <option value="High">High Severity</option>
                          </select>
                        </div>
                        <textarea rows={2} value={reportDesc} onChange={(e) => setReportDesc(e.target.value)} placeholder="Explain what went wrong so Admin can verify with the provider..." />
                        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
                          <button type="button" className="action-reject" onClick={() => submitReport(b)}>Submit Report to Admin</button>
                          <button type="button" className="btn btn-outline" onClick={() => setReportingId(null)}>Cancel</button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {existingRev && reviewingId !== b.id && (
                    <div className="review-item">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                        <strong>Your Review</strong>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span className="gold">{"★".repeat(existingRev.rating)}{"☆".repeat(5 - existingRev.rating)}</span>
                          <button type="button" className="action-accept" onClick={() => startEditReview(b.id, existingRev)}>
                            <Pencil size={13} /> Edit
                          </button>
                          <button type="button" className="action-reject" onClick={() => deleteReview(existingRev.id)}>
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                      <p style={{ margin: "6px 0 0" }}>{existingRev.comment}</p>
                    </div>
                  )}

                  <AnimatePresence>
                    {reviewingId === b.id && (
                      <motion.div className="review-form-box" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                          <span>{editingReviewId ? "Update Rating:" : "Your Rating:"}</span>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <motion.button key={star} type="button" whileHover={{ scale: 1.25 }} whileTap={{ scale: 0.9 }} className={`star-btn ${star <= rating ? "star-active" : ""}`} onClick={() => setRating(star)}>
                              ★
                            </motion.button>
                          ))}
                        </div>
                        <textarea rows={2} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share your experience with this service provider..." />
                        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
                          <button type="button" className="btn btn-primary" onClick={() => submitReview(b)}>
                            {editingReviewId ? "Save Review" : "Submit Review"}
                          </button>
                          <button type="button" className="btn btn-outline" onClick={() => { setReviewingId(null); setEditingReviewId(null); }}>
                            Cancel
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      ) : (
        <EmptyState text="No bookings match this status filter." />
      )}
    </>
  );
}

export function Favourites() {
  const { approvedServices, favourites } = useApp();
  const favList = approvedServices.filter((s) => favourites.includes(s.id));

  return (
    <>
      <PageHeading eyebrow="SAVED SERVICES" title="Your favourites." description="Quick access to your favourite Admin-verified local professionals." />
      {favList.length ? (
        <StaggerGrid className="providers-grid">
          {favList.map((p) => <StaggerItem key={p.id}><ProviderCard provider={p} /></StaggerItem>)}
        </StaggerGrid>
      ) : (
        <EmptyState text="No favourites saved yet. Click the heart icon on any service card to save it here." />
      )}
    </>
  );
}

export function CustomerProfile() {
  const { user, updateProfile } = useApp();
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "+91 98401 11223");
  const [location, setLocation] = useState(user?.location || "Anna Nagar, Chennai");
  const [bio, setBio] = useState(user?.bio || "");

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name, phone, location, bio });
  };

  return (
    <>
      <PageHeading eyebrow="ACCOUNT SETTINGS" title="My profile." description="View and update your personal details for faster bookings." />
      <form className="panel stacked-form" style={{ padding: 26, maxWidth: 680 }} onSubmit={handleSave}>
        <label>Full Name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
        <label>Email Address (read-only)<input value={user?.email || ""} disabled /></label>
        <label>Phone Number<input value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
        <label>Service Address / Area<input value={location} onChange={(e) => setLocation(e.target.value)} /></label>
        <label>Notes / Preferences<textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Preferred time slots, gate instructions..." /></label>
        <button type="submit" className="btn btn-primary" style={{ justifySelf: "start" }}><Save size={16} /> Save Profile</button>
      </form>
    </>
  );
}
