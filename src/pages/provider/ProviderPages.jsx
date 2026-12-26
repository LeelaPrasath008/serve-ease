import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Check, X, Clock, CalendarDays, BriefcaseBusiness, Plus,
  Star, TrendingUp, Pencil, Trash2, Save, Play, CheckCircle2, Sparkles
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { categories } from "../../data/providers";
import VerifiedBadge from "../../components/common/VerifiedBadge";
import {
  AnimatedCounter, SpotlightCard, StaggerGrid, StaggerItem, DonutRing, FloatingParticles, AnimatedLineChart
} from "../../components/common/MotionPrimitives";

function Heading({ title, description }) {
  return (
    <motion.div
      className="page-heading"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <span className="section-topline">PROVIDER STUDIO</span>
      <h1>{title}</h1>
      <p className="muted">{description}</p>
    </motion.div>
  );
}

function Stat({ label, value, prefix = "", suffix = "", icon }) {
  return (
    <SpotlightCard className="stat-card">
      <div className="stat-card-inner">
        <span className="stat-icon-box">{icon}</span>
        <div>
          <strong><AnimatedCounter value={value} prefix={prefix} suffix={suffix} /></strong>
          <small>{label}</small>
        </div>
      </div>
    </SpotlightCard>
  );
}

const WEEKLY_BOOKING_TREND = [
  { label: "Mon", value: 4 },
  { label: "Tue", value: 6 },
  { label: "Wed", value: 5 },
  { label: "Thu", value: 9 },
  { label: "Fri", value: 8 },
  { label: "Sat", value: 12 },
  { label: "Sun", value: 7 }
];

const SERVICE_IMAGE_PRESETS = [
  { label: "Cleaning", url: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700" },
  { label: "Plumbing", url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700" },
  { label: "Electrical", url: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=700" },
  { label: "Painting", url: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=700" },
  { label: "Appliance", url: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700" },
  { label: "Garden", url: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700" }
];

const DEMO_MONTHLY_REVENUE = [
  { month: "Jul", amount: 6400 },
  { month: "Aug", amount: 8200 },
  { month: "Sep", amount: 7500 },
  { month: "Oct", amount: 10900 },
  { month: "Nov", amount: 12400 },
  { month: "Dec", amount: 14800 }
];

export function ProviderDashboard() {
  const { bookings, services, reviews, user, reports, respondToReport } = useApp();
  const [replyMap, setReplyMap] = useState({});
  const providerId = user?.providerId || user?.id || "p1";
  const myServices = services.filter(
    (s) => s.providerId === providerId || s.providerName === user?.name
  );
  const mine = bookings.filter(
    (b) => b.providerId === providerId || b.provider === user?.name || providerId === "p1"
  );
  const myReviews = reviews.filter(
    (r) => r.providerId === providerId || r.providerName === user?.name
  );

  const myInquiries = (reports || []).filter(
    (r) => (r.providerId === providerId || r.providerName === user?.name) && r.status === "Awaiting Provider Response"
  );
  const completed = mine.filter((b) => b.status === "Completed");
  const pending = mine.filter((b) => b.status === "Requested");
  const demoRevenue = completed.reduce((acc, b) => acc + (Number(b.price) || 0), 0);
  const avgRating = myReviews.length
    ? Number((myReviews.reduce((a, r) => a + r.rating, 0) / myReviews.length).toFixed(1))
    : 4.9;

  const completionRate = mine.length ? (completed.length / mine.length) * 100 : 100;
  const approvedCount = myServices.filter((s) => s.approvalStatus === "Approved").length;
  const approvalRate = myServices.length ? (approvedCount / myServices.length) * 100 : 100;

  const maxRev = Math.max(...DEMO_MONTHLY_REVENUE.map((d) => d.amount));

  return (
    <>
      <Heading
        title={`Welcome, ${user?.name || "Provider"}.`}
        description="Track bookings, manage Admin-verified services, and monitor your demo analytics."
      />

      <motion.div
        className="welcome-banner panel banner-provider"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <FloatingParticles count={8} />
        <div style={{ position: "relative", zIndex: 2 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 8 }}>
            <span className="section-topline" style={{ marginBottom: 0 }}><Sparkles size={13} style={{ display: "inline", marginRight: 5 }} />YOUR PROFESSIONAL STUDIO</span>
            {user?.verificationStatus === "Verified" && user?.verifiedProviderId && (
              <>
                <span className="digital-id-chip chip-gold">{user.verifiedProviderId}</span>
                <VerifiedBadge verified={true} size="sm" />
              </>
            )}
          </div>
          <h2>Deliver great work. Build lasting trust.</h2>
          <p>
            You have {myServices.length} listed service(s) ({approvedCount} Approved,{" "}
            {myServices.filter((s) => s.approvalStatus === "Pending").length} Pending Admin review).
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link to="/provider/requests" className="btn btn-primary">View booking requests →</Link>
            <Link to="/provider/services" className="btn btn-outline">Add / Manage services</Link>
          </div>
        </div>
        <div className="welcome-art">✦</div>
      </motion.div>


      {myInquiries.length > 0 && (
        <div className="panel" style={{ padding: 20, marginBottom: 22, borderColor: "rgba(255,155,145,0.45)", background: "rgba(65,20,20,0.28)" }}>
          <span className="section-topline" style={{ color: "#ff9b91", marginBottom: 8 }}>ACTION REQUIRED · ADMIN VERIFICATION INQUIRY</span>
          <div style={{ display: "grid", gap: 14 }}>
            {myInquiries.map((rep) => (
              <div key={rep.id} style={{ display: "grid", gap: 8 }}>
                <div>
                  <strong>Report #{rep.id} ({rep.category})</strong> — <small className="muted">Booking {rep.bookingId}</small>
                  <p className="muted" style={{ margin: "4px 0" }}>Customer statement: "{rep.description}"</p>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <input
                    className="filter-input-sm"
                    style={{ flex: 1, minWidth: 220 }}
                    value={replyMap[rep.id] || ""}
                    onChange={(e) => setReplyMap((m) => ({ ...m, [rep.id]: e.target.value }))}
                    placeholder="Provide your explanation or resolution details for Admin..."
                  />
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      respondToReport(rep.id, replyMap[rep.id] || "");
                      setReplyMap((m) => ({ ...m, [rep.id]: "" }));
                    }}
                  >
                    Send Response to Admin
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <StaggerGrid className="stats-grid">
        <StaggerItem><Stat label="Total bookings" value={mine.length} icon={<CalendarDays />} /></StaggerItem>
        <StaggerItem><Stat label="Pending requests" value={pending.length} icon={<Clock />} /></StaggerItem>
        <StaggerItem><Stat label="Completed jobs" value={completed.length} icon={<Check />} /></StaggerItem>
        <StaggerItem><Stat label="Demo revenue" value={demoRevenue} prefix="₹" icon={<TrendingUp />} /></StaggerItem>
        <StaggerItem><Stat label="Average rating" value={avgRating} suffix=" ★" icon={<Star />} /></StaggerItem>
      </StaggerGrid>

      <div className="donut-row-grid">
        <SpotlightCard style={{ padding: 20 }}>
          <DonutRing
            percent={completionRate}
            label="Job Completion Rate"
            sublabel={`${completed.length} of ${mine.length} bookings completed`}
            color="#35d18a"
          />
        </SpotlightCard>
        <SpotlightCard style={{ padding: 20 }}>
          <DonutRing
            percent={approvalRate}
            label="Service Verification"
            sublabel={`${approvedCount} of ${myServices.length} services approved`}
            color="#d8bd82"
          />
        </SpotlightCard>
      </div>

      <div className="panel overview-panel" style={{ marginBottom: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h2 style={{ margin: 0 }}>Weekly bookings trend (Demo)</h2>
          <span className="demo-badge">Simulated trend</span>
        </div>
        <AnimatedLineChart data={WEEKLY_BOOKING_TREND} color="#2dd4bf" />
      </div>

      <div className="admin-overview-grid">
        <div className="panel overview-panel">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2>Monthly revenue (Demo)</h2>
            <span className="demo-badge">Simulated data</span>
          </div>
          <div className="animated-bar-chart">
            {DEMO_MONTHLY_REVENUE.map((item, idx) => {
              const pct = Math.round((item.amount / maxRev) * 100);
              return (
                <div key={item.month} className="chart-col">
                  <small className="chart-val">₹{(item.amount / 1000).toFixed(1)}k</small>
                  <div className="chart-track">
                    <motion.div
                      className="chart-fill"
                      initial={{ height: 0 }}
                      animate={{ height: `${pct}%` }}
                      transition={{ duration: 0.75, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <small className="muted">{item.month}</small>
                </div>
              );
            })}
          </div>
        </div>

        <div className="panel overview-panel">
          <h2>Booking statistics</h2>
          {["Requested", "Accepted", "In Progress", "Completed", "Rejected", "Cancelled"].map((status) => {
            const count = mine.filter((b) => b.status === status).length;
            const pct = mine.length ? Math.round((count / mine.length) * 100) : 0;
            return (
              <div className="stat-bar-row" key={status}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span>{status}</span>
                  <strong>{count}</strong>
                </div>
                <div className="mini-progress">
                  <motion.div
                    className="mini-progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.65 }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="content-heading">
        <h2>Recent booking requests</h2>
        <Link to="/provider/requests">Manage all →</Link>
      </div>
      <StaggerGrid className="booking-list">
        {mine.slice(0, 4).map((b) => (
          <StaggerItem key={b.id}><BookingRow booking={b} /></StaggerItem>
        ))}
      </StaggerGrid>
    </>
  );
}

export function BookingRequests() {
  const { bookings, updateBooking, user } = useApp();
  const providerId = user?.providerId || user?.id || "p1";
  const mine = bookings.filter(
    (b) => b.providerId === providerId || b.provider === user?.name || providerId === "p1"
  );

  return (
    <>
      <Heading
        title="Booking requests."
        description="Accept or reject incoming requests, start work, and mark jobs as completed."
      />
      <StaggerGrid className="booking-list">
        {mine.map((b) => (
          <StaggerItem key={b.id}>
            <BookingRow booking={b} actions updateBooking={updateBooking} />
          </StaggerItem>
        ))}
      </StaggerGrid>
      {!mine.length && <div className="empty-state panel">No booking requests yet.</div>}
    </>
  );
}

function BookingRow({ booking, actions = false, updateBooking }) {
  return (
    <div className="booking-card panel">
      <div className="booking-card-main">
        <span className="booking-service-icon"><BriefcaseBusiness /></span>
        <div>
          <strong>{booking.service} <small className="muted">#{booking.id}</small></strong>
          <p className="muted" style={{ margin: "3px 0" }}>
            {booking.customer} · {booking.date} · {booking.time} · ₹{booking.price}
          </p>
          <small className="muted">{booking.description}</small>
        </div>
      </div>

      <div className="booking-card-actions">
        <span className={`status-pill status-${booking.status.toLowerCase().replace(" ", "-")}`}>
          {booking.status}
        </span>

        {actions && booking.status === "Requested" && (
          <>
            <button className="action-accept" onClick={() => updateBooking(booking.id, "Accepted")}>
              <Check size={15} /> Accept
            </button>
            <button className="action-reject" onClick={() => updateBooking(booking.id, "Rejected")}>
              <X size={15} /> Reject
            </button>
          </>
        )}
        {actions && booking.status === "Accepted" && (
          <button className="action-accept" onClick={() => updateBooking(booking.id, "In Progress")}>
            <Play size={15} /> Start Job
          </button>
        )}
        {actions && booking.status === "In Progress" && (
          <button className="action-accept" onClick={() => updateBooking(booking.id, "Completed")}>
            <CheckCircle2 size={15} /> Mark Completed
          </button>
        )}
      </div>
    </div>
  );
}

export function ManageServices() {
  const { services, addService, updateService, deleteService, user } = useApp();
  const providerId = user?.providerId || user?.id || "p1";
  const myServices = services.filter(
    (s) => s.providerId === providerId || s.providerName === user?.name
  );

  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("plumbing");
  const [price, setPrice] = useState("599");
  const [location, setLocation] = useState(user?.location || "Anna Nagar, Chennai");
  const [about, setAbout] = useState("");
  const [skillsText, setSkillsText] = useState("");
  const [selectedImage, setSelectedImage] = useState(SERVICE_IMAGE_PRESETS[0].url);
  const [feedback, setFeedback] = useState("");
  const [serviceSearch, setServiceSearch] = useState("");
  const [statusTab, setStatusTab] = useState("All");

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setCategory("plumbing");
    setPrice("599");
    setAbout("");
    setSkillsText("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const skills = skillsText.split(",").map((s) => s.trim()).filter(Boolean);

    if (editingId) {
      updateService(editingId, {
        title: title.trim(),
        category,
        price: Number(price) || 499,
        location,
        about,
        skills: skills.length ? skills : ["Verified Service"],
        image: selectedImage
      }, true);
      setFeedback("Service updated successfully!");
    } else {
      addService({
        title: title.trim(),
        category,
        price: Number(price) || 499,
        location,
        about,
        skills,
        image: selectedImage
      });
      setFeedback("Service submitted to Admin for verification! Once approved, it will appear in the Customer dashboard.");
    }
    resetForm();
    setTimeout(() => setFeedback(""), 4000);
  };

  const startEdit = (srv) => {
    setEditingId(srv.id);
    setTitle(srv.title || srv.serviceName);
    setCategory(srv.category || "plumbing");
    setPrice(String(srv.price || 499));
    setLocation(srv.location || "");
    setAbout(srv.about || "");
    setSkillsText((srv.skills || []).join(", "));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Heading
        title="My services."
        description="Add new services for Admin verification or update your existing listings. Only Approved services appear to customers."
      />

      <form className="panel stacked-form" style={{ padding: 24, marginBottom: 28 }} onSubmit={handleSubmit}>
        <h3 style={{ margin: 0 }}>{editingId ? "Edit service" : "Add a new service"}</h3>
        <div className="form-two-col">
          <label>
            Service Title
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Overhead Tank Cleaning" required />
          </label>
          <label>
            Category
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label>
            Base Price (₹)
            <input type="number" min="99" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </label>
          <label>
            Service Area / Location
            <input value={location} onChange={(e) => setLocation(e.target.value)} required />
          </label>
        </div>
        <label>
          Skills / Highlights (comma-separated)
          <input value={skillsText} onChange={(e) => setSkillsText(e.target.value)} placeholder="Leak detection, Quick turnaround, Warranty included" />
        </label>
        <div>
          <span style={{ display: "block", fontSize: "0.9rem", fontWeight: 600, marginBottom: 8 }}>Select Service Cover Image</span>
          <div className="image-picker-grid">
            {SERVICE_IMAGE_PRESETS.map((img) => (
              <button
                key={img.label}
                type="button"
                className={`image-pick-tile ${selectedImage === img.url ? "active" : ""}`}
                onClick={() => setSelectedImage(img.url)}
              >
                <img src={img.url} alt={img.label} />
                <small>{img.label}</small>
              </button>
            ))}
          </div>
        </div>
        <label>
          Service Description
          <textarea rows={2} value={about} onChange={(e) => setAbout(e.target.value)} placeholder="Describe what's included in this service..." />
        </label>
        {feedback && <p className="form-success">{feedback}</p>}
        <div style={{ display: "flex", gap: 10 }}>
          <button type="submit" className="btn btn-primary">
            <Plus size={16} /> {editingId ? "Save Changes" : "Submit for Admin Verification"}
          </button>
          {editingId && (
            <button type="button" className="btn btn-outline" onClick={resetForm}>Cancel Edit</button>
          )}
        </div>
      </form>

      <div className="discover-toolbar panel" style={{ marginBottom: 14 }}>
        <input
          className="filter-input-sm"
          style={{ flex: 1 }}
          value={serviceSearch}
          onChange={(e) => setServiceSearch(e.target.value)}
          placeholder="Search your services by title or area..."
        />
        <div className="filter-pills-row" style={{ marginBottom: 0 }}>
          {["All", "Approved", "Pending", "Rejected"].map((tab) => (
            <button key={tab} type="button" className={`filter-pill ${statusTab === tab ? "filter-pill-active" : ""}`} onClick={() => setStatusTab(tab)}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      <StaggerGrid className="management-list">
        {myServices
          .filter((srv) => {
            const matchesTab = statusTab === "All" || (srv.approvalStatus || "Pending") === statusTab;
            const q = serviceSearch.toLowerCase();
            const matchesQ = !q || (srv.title || "").toLowerCase().includes(q) || (srv.location || "").toLowerCase().includes(q);
            return matchesTab && matchesQ;
          })
          .map((srv) => (
          <StaggerItem key={srv.id}>
            <div className="management-row panel">
              <div className="admin-person">
                <img src={srv.image} alt={srv.title} />
                <div>
                  <strong>{srv.title || srv.serviceName}</strong>
                  <p className="muted" style={{ margin: "3px 0" }}>
                    ₹{srv.price} · {srv.category} · {srv.location}
                  </p>
                  <small className="muted">{srv.about}</small>
                {srv.approvalStatus === "Rejected" && srv.rejectionReason && (
                  <p style={{ color: "#ff8a8a", fontSize: "0.82rem", margin: "6px 0 0" }}>Rejection reason: {srv.rejectionReason}</p>
                )}
                </div>
              </div>
              <span
                className={`status-pill ${
                  srv.approvalStatus === "Approved"
                    ? "status-completed"
                    : srv.approvalStatus === "Rejected"
                    ? "status-rejected"
                    : "status-requested"
                }`}
              >
                {srv.approvalStatus || "Pending"}
              </span>
              <div className="row-actions">
                <button type="button" className="action-accept" onClick={() => startEdit(srv)}>
                  <Pencil size={14} /> {srv.approvalStatus === "Rejected" ? "Edit & Resubmit" : "Edit"}
                </button>
                <button type="button" className="action-reject" onClick={() => deleteService(srv.id)}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </>
  );
}

export function Availability() {
  const { availability, setAvailability } = useApp();
  const [saved, setSaved] = useState(false);

  const toggleDay = (day) => {
    setAvailability((old) => ({
      ...old,
      [day]: { ...old[day], enabled: !old[day].enabled }
    }));
  };

  const updateTime = (day, field, val) => {
    setAvailability((old) => ({
      ...old,
      [day]: { ...old[day], [field]: val }
    }));
  };

  return (
    <>
      <Heading
        title="Weekly availability."
        description="Set the days and hours when customers can book your services."
      />
      <div className="panel" style={{ padding: 24, display: "grid", gap: 14, maxWidth: 740 }}>
        {Object.entries(availability).map(([day, cfg]) => (
          <div key={day} className="availability-row">
            <label style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 140 }}>
              <input type="checkbox" checked={cfg.enabled} onChange={() => toggleDay(day)} />
              <strong>{day}</strong>
            </label>
            {cfg.enabled ? (
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <input type="time" value={cfg.start} onChange={(e) => updateTime(day, "start", e.target.value)} />
                <span className="muted">to</span>
                <input type="time" value={cfg.end} onChange={(e) => updateTime(day, "end", e.target.value)} />
              </div>
            ) : (
              <span className="muted">Unavailable</span>
            )}
          </div>
        ))}
        {saved && <p className="form-success">Availability schedule saved!</p>}
        <button
          type="button"
          className="btn btn-primary"
          style={{ justifySelf: "start" }}
          onClick={() => {
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
          }}
        >
          <Save size={16} /> Save Schedule
        </button>
      </div>
    </>
  );
}

export function ProviderProfile() {
  const { user, updateProfile, reviews } = useApp();
  const providerId = user?.providerId || user?.id || "p1";
  const myReviews = reviews.filter((r) => r.providerId === providerId || r.providerName === user?.name);

  const [name, setName] = useState(user?.name || "");
  const [title, setTitle] = useState(user?.title || "Service Specialist");
  const [phone, setPhone] = useState(user?.phone || "+91 98402 44556");
  const [location, setLocation] = useState(user?.location || "Anna Nagar, Chennai");
  const [experience, setExperience] = useState(user?.experience || "8 years");
  const [bio, setBio] = useState(user?.bio || "");
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name, title, phone, location, experience, bio });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <>
      <Heading
        title="Provider profile & reviews."
        description="Keep your public profile up to date and read customer feedback."
      />
      <div className="details-layout">
        <form className="panel stacked-form" style={{ padding: 24 }} onSubmit={handleSave}>
          <h3 style={{ margin: 0 }}>Edit Profile</h3>
          <label>Full Name / Business Name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
          <label>Professional Title<input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
          <label>Phone Number<input value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
          <label>Location<input value={location} onChange={(e) => setLocation(e.target.value)} /></label>
          <label>Experience<input value={experience} onChange={(e) => setExperience(e.target.value)} /></label>
          <label>About / Bio<textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} /></label>
          {saved && <p className="form-success">Provider profile updated!</p>}
          <button type="submit" className="btn btn-primary" style={{ justifySelf: "start" }}>
            <Save size={16} /> Save Profile
          </button>
        </form>

        <div className="panel" style={{ padding: 24, alignSelf: "start" }}>
          <h3 style={{ marginTop: 0 }}>Customer Reviews ({myReviews.length})</h3>
          {myReviews.length ? (
            <div style={{ display: "grid", gap: 12 }}>
              {myReviews.map((rev) => (
                <div key={rev.id} className="review-item">
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <strong>{rev.customerName}</strong>
                    <span className="gold">{"★".repeat(rev.rating)}{"☆".repeat(5 - rev.rating)}</span>
                  </div>
                  <small className="muted">{rev.serviceName} · {rev.createdAt}</small>
                  <p style={{ margin: "6px 0 0" }}>{rev.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">No customer reviews yet.</p>
          )}
        </div>
      </div>
    </>
  );
}
