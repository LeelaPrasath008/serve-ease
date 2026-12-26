import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldCheck, Check, X, Clock, Award, Star, MapPin, Phone, Mail,
  CalendarDays, Heart, BriefcaseBusiness, Share2, Search, Pencil, Save,
  CheckCircle2, Sparkles, ArrowLeft, Lock, Bell, Eye, FileText, Upload
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { categories } from "../../data/providers";
import VerifiedBadge from "../../components/common/VerifiedBadge";
import ProviderDocUploadCard from "../../components/common/ProviderDocUploadCard";
import ProviderCard from "../../components/common/ProviderCard";
import Logo from "../../components/common/Logo";
import {
  AnimatedCounter, SpotlightCard, StaggerGrid, StaggerItem, FloatingParticles
} from "../../components/common/MotionPrimitives";

const AVATAR_PRESETS = [
  "",
  "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300",
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300",
  "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=300",
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=300"
];

/* =========================================================
   1. CUSTOMER DIGITAL PROFILE — "MY PERSONAL SPACE"
   ========================================================= */
export function CustomerDigitalProfile() {
  const { user, bookings, reviews, favourites, updateProfile, showToast } = useApp();
  const mine = bookings.filter((b) => b.customer === user?.name || user?.role === "customer");
  const completed = mine.filter((b) => b.status === "Completed");
  const myReviews = reviews.filter((r) => r.customerName === user?.name);

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [location, setLocation] = useState(user?.location || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [avatar, setAvatar] = useState(user?.avatar || "");
  const [notifPrefs, setNotifPrefs] = useState(
    user?.notifPrefs || { bookingUpdates: true, promoAlerts: false, reviewReminders: true }
  );
  const [error, setError] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2) return setError("Name must be at least 2 characters.");
    if (!email.includes("@")) return setError("Please enter a valid email address.");
    updateProfile({ name: name.trim(), email: email.trim(), phone, location, bio, avatar, notifPrefs });
    setEditing(false);
  };

  const cancelEdit = () => {
    setName(user?.name || "");
    setEmail(user?.email || "");
    setPhone(user?.phone || "");
    setLocation(user?.location || "");
    setBio(user?.bio || "");
    setAvatar(user?.avatar || "");
    setError("");
    setEditing(false);
  };

  // Activity-driven achievements
  const achievements = [
    { id: "first", title: "First Booking", desc: "Placed your first service request", unlocked: mine.length >= 1 },
    { id: "regular", title: "Regular Customer", desc: "3+ bookings on ServeEase", unlocked: mine.length >= 3 },
    { id: "reviewer", title: "Trusted Reviewer", desc: "Submitted at least 1 review", unlocked: myReviews.length >= 1 },
    { id: "explorer", title: "Service Explorer", desc: "Saved 2+ favourite services", unlocked: favourites.length >= 2 },
    { id: "loyal", title: "Loyal Customer", desc: "2+ completed bookings", unlocked: completed.length >= 2 }
  ];

  // Activity timeline
  const timeline = [
    { title: "Account Created", desc: `Assigned permanent Customer ID ${user?.digitalId || "SE-CUS-2026-0001"}`, date: user?.joinedAt || "2026-10-12" },
    ...(mine.length ? [{ title: "First Booking Placed", desc: `${mine[mine.length - 1].service} with ${mine[mine.length - 1].provider}`, date: mine[mine.length - 1].createdAt || mine[mine.length - 1].date }] : []),
    ...(completed.length ? [{ title: `${completed.length} Booking(s) Completed`, desc: "Verified service visits completed", date: completed[0].date }] : []),
    ...(myReviews.length ? [{ title: "Review Published", desc: `Rated ${myReviews[0].providerName} ${myReviews[0].rating}★`, date: myReviews[0].createdAt }] : []),
    ...(favourites.length ? [{ title: "Favourites Curated", desc: `${favourites.length} favourite service(s) saved`, date: "Active" }] : [])
  ];

  return (
    <>
      <motion.div className="page-heading" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <span className="section-topline">MY PERSONAL SPACE · DIGITAL IDENTITY</span>
        <h1>Customer Digital Profile</h1>
        <p className="muted">Your permanent ServeEase member identity, activity timeline, achievements, and preferences.</p>
      </motion.div>

      {/* Premium Customer Identity Card */}
      <motion.div
        className="digital-id-card id-card-customer panel"
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <FloatingParticles count={8} />
        <div className="id-card-top">
          <div className="id-avatar-ring">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} />
            ) : (
              <span>{(user?.name || "C").slice(0, 1).toUpperCase()}</span>
            )}
          </div>
          <div className="id-card-main">
            <div className="id-badge-row">
              <span className="digital-id-chip">{user?.digitalId || "SE-CUS-2026-0001"}</span>
              <span className="status-pill status-completed">{user?.status || "Active"}</span>
            </div>
            <h2>{user?.name || "Demo Customer"}</h2>
            <div className="id-meta-grid">
              <span><Mail size={14} /> {user?.email}</span>
              <span><Phone size={14} /> {user?.phone || "+91 98401 11223"}</span>
              <span><MapPin size={14} /> {user?.location || "Chennai"}</span>
              <span><CalendarDays size={14} /> Member since {user?.joinedAt || "2026-10-12"}</span>
            </div>
          </div>
          <button type="button" className="btn btn-outline" onClick={() => setEditing((v) => !v)}>
            <Pencil size={15} /> {editing ? "Close Editor" : "Edit Profile"}
          </button>
        </div>
      </motion.div>

      {/* Animated Stats */}
      <StaggerGrid className="stats-grid">
        <StaggerItem>
          <SpotlightCard className="stat-card">
            <div className="stat-card-inner"><span className="stat-icon-box"><CalendarDays /></span><div><strong><AnimatedCounter value={mine.length} /></strong><small>Total bookings</small></div></div>
          </SpotlightCard>
        </StaggerItem>
        <StaggerItem>
          <SpotlightCard className="stat-card">
            <div className="stat-card-inner"><span className="stat-icon-box"><CheckCircle2 /></span><div><strong><AnimatedCounter value={completed.length} /></strong><small>Completed bookings</small></div></div>
          </SpotlightCard>
        </StaggerItem>
        <StaggerItem>
          <SpotlightCard className="stat-card">
            <div className="stat-card-inner"><span className="stat-icon-box"><Star /></span><div><strong><AnimatedCounter value={myReviews.length} /></strong><small>Reviews submitted</small></div></div>
          </SpotlightCard>
        </StaggerItem>
        <StaggerItem>
          <SpotlightCard className="stat-card">
            <div className="stat-card-inner"><span className="stat-icon-box"><Heart /></span><div><strong><AnimatedCounter value={favourites.length} /></strong><small>Favourite services</small></div></div>
          </SpotlightCard>
        </StaggerItem>
      </StaggerGrid>

      {/* Editable Form Drawer */}
      <AnimatePresence>
        {editing && (
          <motion.form
            className="panel stacked-form"
            style={{ padding: 24, marginBottom: 26 }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSave}
          >
            <h3 style={{ margin: 0 }}>Edit Personal Information</h3>
            <small className="muted">Your permanent Customer ID ({user?.digitalId}) cannot be altered.</small>
            <div className="form-two-col">
              <label>Full Name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
              <label>Email Address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
              <label>Phone Number<input value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
              <label>Address / Location<input value={location} onChange={(e) => setLocation(e.target.value)} /></label>
            </div>
            <label>Personal Preferences / Bio<textarea rows={2} value={bio} onChange={(e) => setBio(e.target.value)} /></label>
            <div>
              <span style={{ display: "block", fontSize: "0.86rem", fontWeight: 600, marginBottom: 8 }}>Choose Avatar</span>
              <div className="avatar-picker-row">
                {AVATAR_PRESETS.map((url, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`avatar-pick-btn ${avatar === url ? "active" : ""}`}
                    onClick={() => setAvatar(url)}
                  >
                    {url ? <img src={url} alt="Avatar option" /> : <span>{(name || "C")[0]}</span>}
                  </button>
                ))}
              </div>
            </div>
            {error && <p className="form-error">{error}</p>}
            <div style={{ display: "flex", gap: 10 }}>
              <button type="submit" className="btn btn-primary"><Save size={15} /> Save Changes</button>
              <button type="button" className="btn btn-outline" onClick={cancelEdit}>Cancel</button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Achievements + Timeline + Notification Preferences */}
      <div className="details-layout">
        <div className="panel" style={{ padding: 24 }}>
          <h3 style={{ marginTop: 0 }}>Customer Achievements</h3>
          <div className="achievements-grid">
            {achievements.map((a) => (
              <motion.div
                key={a.id}
                className={`achievement-badge ${a.unlocked ? "unlocked" : "locked"}`}
                whileHover={{ y: -3 }}
              >
                <Award size={20} />
                <div>
                  <strong>{a.title}</strong>
                  <small className="muted">{a.desc}</small>
                </div>
              </motion.div>
            ))}
          </div>

          <h3 style={{ marginTop: 28 }}>Notification Preferences</h3>
          <div style={{ display: "grid", gap: 10 }}>
            {[
              ["bookingUpdates", "Booking status & provider updates"],
              ["reviewReminders", "Reminders to rate completed bookings"],
              ["promoAlerts", "New verified services in my area"]
            ].map(([key, label]) => (
              <label key={key} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={!!notifPrefs[key]}
                  onChange={() => {
                    const next = { ...notifPrefs, [key]: !notifPrefs[key] };
                    setNotifPrefs(next);
                    updateProfile({ notifPrefs: next });
                  }}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="panel" style={{ padding: 24, alignSelf: "start" }}>
          <h3 style={{ marginTop: 0 }}>Personal Activity Timeline</h3>
          <div className="vertical-activity-timeline">
            {timeline.map((item, idx) => (
              <div key={idx} className="activity-node">
                <span className="activity-dot" />
                <div>
                  <strong>{item.title}</strong>
                  <p className="muted" style={{ margin: "3px 0" }}>{item.desc}</p>
                  <small className="gold">{item.date}</small>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
            <Link to="/customer/bookings" className="btn btn-outline">Booking History</Link>
            <Link to="/customer/favourites" className="btn btn-outline">Favourites</Link>
          </div>
        </div>
      </div>
    </>
  );
}

/* =========================================================
   2. PROVIDER DIGITAL IDENTITY — "IDENTITY STUDIO"
   ========================================================= */
export function ProviderDigitalProfile() {
  const { user, bookings, reviews, services, updateProfile, submitProviderVerification, showToast } = useApp();
  const providerId = user?.providerId || user?.id;
  const myServices = services.filter((s) => s.providerId === providerId || s.providerName === user?.name);
  const myBookings = bookings.filter((b) => b.providerId === providerId || b.provider === user?.name);
  const completed = myBookings.filter((b) => b.status === "Completed");
  const myReviews = reviews.filter((r) => r.providerId === providerId || r.providerName === user?.name);
  const avgRating = myReviews.length
    ? (myReviews.reduce((a, r) => a + r.rating, 0) / myReviews.length).toFixed(1)
    : "4.9";

  const status = user?.verificationStatus || "Not Submitted";
  const isVerified = status === "Verified" && Boolean(user?.verifiedProviderId);

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [businessName, setBusinessName] = useState(user?.businessName || user?.title || "");
  const [title, setTitle] = useState(user?.title || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [location, setLocation] = useState(user?.location || "");
  const [experience, setExperience] = useState(user?.experience || "5 years");
  const [workingHours, setWorkingHours] = useState(user?.workingHours || "Mon–Sat, 9:00 AM – 6:00 PM");
  const [bio, setBio] = useState(user?.bio || "");
  const [evidence, setEvidence] = useState(user?.verificationEvidence || "");
  const [docType, setDocType] = useState("Government ID (Demo)");
  const [docRef, setDocRef] = useState("");
  const [docFileName, setDocFileName] = useState("");
  const [docs, setDocs] = useState(user?.verificationDocuments || []);

  const addDemoDoc = () => {
    if (!docRef.trim() && !docFileName.trim()) return;
    setDocs((old) => [
      ...old,
      {
        id: `doc-${Date.now()}`,
        type: docType,
        fileName: docFileName.trim() || `${docType.toLowerCase().replace(/[^a-z0-9]+/g, "_")}.pdf`,
        refNumber: docRef.trim() || `REF-${Math.floor(10000 + Math.random() * 90000)}`,
        uploadedAt: new Date().toISOString().slice(0, 10)
      }
    ]);
    setDocRef("");
    setDocFileName("");
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name, businessName, title, phone, location, experience, workingHours, bio });
    setEditing(false);
  };

  const shareProfile = () => {
    const publicId = user?.verifiedProviderId || user?.providerId || user?.id;
    const shareUrl = `${window.location.origin}/provider-profile/${publicId}`;
    if (navigator.clipboard) navigator.clipboard.writeText(shareUrl).catch(() => {});
    showToast(`Profile link copied: /provider-profile/${publicId}`);
  };

  const achievements = [
    { id: "first-job", title: "First Completed Job", desc: "Completed 1+ customer booking", unlocked: completed.length >= 1 },
    { id: "top-rated", title: "Top Rated Professional", desc: "Maintained 4.8★+ average rating", unlocked: Number(avgRating) >= 4.8 },
    { id: "trusted", title: "Trusted Provider", desc: "Completed SVPI Profile Verification", unlocked: isVerified },
    { id: "ten-jobs", title: "10 Successful Bookings", desc: "Reached 10 completed jobs", unlocked: completed.length >= 10 },
    { id: "fifty-jobs", title: "50 Successful Bookings", desc: "Reached 50 completed jobs", unlocked: completed.length >= 50 },
    { id: "feedback", title: "Excellent Feedback", desc: "Received 5★ customer review", unlocked: myReviews.some((r) => r.rating === 5) }
  ];

  return (
    <>
      <motion.div className="page-heading" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <span className="section-topline">PROFESSIONAL IDENTITY STUDIO · SVPI</span>
        <h1>Provider Digital Identity</h1>
        <p className="muted">Your ServeEase Verified Professional Identity card, verification status, portfolio, and public profile.</p>
      </motion.div>

      {/* Emerald & Champagne Gold Professional Identity Card */}
      <motion.div
        className="digital-id-card id-card-provider panel"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <FloatingParticles count={10} />
        <div className="id-card-top">
          <div className={`id-avatar-ring ${isVerified ? "ring-gold" : ""}`}>
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} />
            ) : (
              <span>{(user?.name || "P").slice(0, 1).toUpperCase()}</span>
            )}
          </div>

          <div className="id-card-main">
            <div className="id-badge-row">
              {isVerified ? (
                <motion.span
                  className="digital-id-chip chip-gold"
                  initial={{ opacity: 0, letterSpacing: "0.22em" }}
                  animate={{ opacity: 1, letterSpacing: "0.06em" }}
                  transition={{ duration: 0.6 }}
                >
                  ID: {user.verifiedProviderId}
                </motion.span>
              ) : (
                <span className="digital-id-chip">Provider ID: Issued after verification</span>
              )}
              <VerifiedBadge verified={isVerified} />
              <span className={`status-pill ${
                isVerified ? "status-completed" : status === "Rejected" ? "status-rejected" : "status-requested"
              }`}>
                {status}
              </span>
            </div>

            <h2>{user?.name} {user?.businessName && <small className="gold" style={{ fontSize: "1rem", fontWeight: 600 }}>· {user.businessName}</small>}</h2>
            <p className="muted" style={{ margin: "2px 0 10px" }}>{user?.title || "Local Service Professional"} · {user?.experience || "5 years"} experience</p>

            <div className="id-meta-grid">
              <span><MapPin size={14} /> {user?.location || "Chennai"}</span>
              <span><Star size={14} /> {avgRating} ★ ({myReviews.length} reviews)</span>
              <span><CheckCircle2 size={14} /> {completed.length} completed jobs</span>
              {user?.verificationDate && <span><ShieldCheck size={14} /> Verified on {user.verificationDate}</span>}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <button type="button" className="btn btn-primary" onClick={shareProfile}>
              <Share2 size={15} /> Share Profile
            </button>
            <Link to={`/provider-profile/${user?.verifiedProviderId || user?.providerId || user?.id}`} className="btn btn-outline">
              <Eye size={15} /> Public View
            </Link>
            <button type="button" className="btn btn-outline" onClick={() => setEditing((v) => !v)}>
              <Pencil size={15} /> {editing ? "Close" : "Edit Info"}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Verification Status Action Box (Separate from Service Approval!) */}
      {isVerified ? (
        <div className="panel verification-banner-box" style={{ padding: 20, marginBottom: 24 }}>
          <span className="section-topline" style={{ marginBottom: 6 }}>PROFILE VERIFICATION STATUS (SVPI)</span>
          <p style={{ margin: 0 }}>
            Your professional identity is <strong>Verified</strong> (ID: <strong className="gold">{user.verifiedProviderId}</strong>). Note: Individual services still require separate Admin approval before appearing to customers.
          </p>
        </div>
      ) : (
        <ProviderDocUploadCard />
      )}

      {/* Edit Profile Drawer */}
      <AnimatePresence>
        {editing && (
          <motion.form
            className="panel stacked-form"
            style={{ padding: 24, marginBottom: 24 }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSave}
          >
            <h3 style={{ margin: 0 }}>Edit Business & Profile Details</h3>
            <small className="muted">Editing your profile will never change your permanent Verified Provider ID.</small>
            <div className="form-two-col">
              <label>Full Name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
              <label>Business Name<input value={businessName} onChange={(e) => setBusinessName(e.target.value)} /></label>
              <label>Professional Title<input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
              <label>Phone<input value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
              <label>Location<input value={location} onChange={(e) => setLocation(e.target.value)} /></label>
              <label>Experience<input value={experience} onChange={(e) => setExperience(e.target.value)} /></label>
            </div>
            <label>Working Hours<input value={workingHours} onChange={(e) => setWorkingHours(e.target.value)} /></label>
            <label>Professional Bio<textarea rows={2} value={bio} onChange={(e) => setBio(e.target.value)} /></label>
            <div style={{ display: "flex", gap: 10 }}>
              <button type="submit" className="btn btn-primary"><Save size={15} /> Save Profile</button>
              <button type="button" className="btn btn-outline" onClick={() => setEditing(false)}>Cancel</button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Portfolio, Achievements & Reviews */}
      <div className="details-layout">
        <div className="panel" style={{ padding: 24 }}>
          <h3 style={{ marginTop: 0 }}>Professional Portfolio</h3>
          <p className="muted" style={{ lineHeight: 1.65 }}>{user?.bio || "Dedicated local service specialist delivering quality work."}</p>
          <p className="muted" style={{ fontSize: "0.88rem" }}><strong>Working Hours:</strong> {user?.workingHours || "Mon–Sat, 9:00 AM – 6:00 PM"}</p>
          <div className="skills-row">
            {(user?.skills || ["Verified Service", "Punctual", "Quality Guaranteed"]).map((sk) => (
              <span key={sk} className="skill-pill">{sk}</span>
            ))}
          </div>

          <h4 style={{ marginTop: 24 }}>Portfolio Gallery</h4>
          <div className="portfolio-gallery-grid">
            {(user?.portfolioImages?.length ? user.portfolioImages : myServices.slice(0, 3).map((s) => s.image)).map((img, i) => (
              <motion.img key={i} src={img} alt="Portfolio work" whileHover={{ scale: 1.03 }} />
            ))}
          </div>

          <h4 style={{ marginTop: 24 }}>Provider Achievements</h4>
          <div className="achievements-grid">
            {achievements.map((a) => (
              <div key={a.id} className={`achievement-badge ${a.unlocked ? "unlocked" : "locked"}`}>
                <Award size={18} />
                <div>
                  <strong>{a.title}</strong>
                  <small className="muted">{a.desc}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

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

/* =========================================================
   3. ADMIN AUTHORITY PROFILE & ACTIVITY LEDGER
   ========================================================= */
export function AdminDigitalProfile() {
  const { user, adminLogs, updateProfile, showToast } = useApp();
  const [name, setName] = useState(user?.name || "ServeEase Admin");
  const [adminTitle, setAdminTitle] = useState(user?.adminTitle || "Chief Platform Administrator");
  const [phone, setPhone] = useState(user?.phone || "+91 90000 00001");
  const [newPassword, setNewPassword] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name, adminTitle, phone });
    if (newPassword.length >= 6) {
      setNewPassword("");
      showToast("Demo password updated in session!");
    }
  };

  return (
    <>
      <motion.div className="page-heading" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <span className="section-topline">AUTHORITY PROFILE · CONTROL TOWER</span>
        <h1>Administrator Identity & Activity Ledger</h1>
        <p className="muted">Manage your authority profile and audit every verification and moderation action performed on ServeEase.</p>
      </motion.div>

      <motion.div className="digital-id-card id-card-admin panel" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="id-card-top">
          <div className="id-avatar-ring ring-gold">
            <span>{(user?.name || "A").slice(0, 1).toUpperCase()}</span>
          </div>
          <div className="id-card-main">
            <div className="id-badge-row">
              <span className="digital-id-chip chip-gold">{user?.digitalId || "SE-ADM-2026-0001"}</span>
              <span className="status-pill status-completed">Authority Active</span>
            </div>
            <h2>{user?.name || "ServeEase Admin"}</h2>
            <p className="gold" style={{ margin: "2px 0 10px", fontWeight: 600 }}>{user?.adminTitle || "Chief Platform Administrator"}</p>
            <div className="id-meta-grid">
              <span><Mail size={14} /> {user?.email || "admin@serveease.demo"}</span>
              <span><Phone size={14} /> {user?.phone || "+91 90000 00001"}</span>
              <span><CalendarDays size={14} /> Appointed {user?.joinedAt || "2026-08-01"}</span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="details-layout" style={{ marginTop: 24 }}>
        {/* Admin Activity Ledger */}
        <div className="panel" style={{ padding: 24 }}>
          <h3 style={{ marginTop: 0 }}>Administrative Activity Ledger ({adminLogs.length})</h3>
          <div className="vertical-activity-timeline">
            {adminLogs.map((log) => (
              <div key={log.id} className="activity-node">
                <span className="activity-dot" />
                <div style={{ width: "100%" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                    <strong>{log.action}</strong>
                    <span className={`status-pill ${log.status === "Verified" || log.status === "Approved" ? "status-completed" : "status-rejected"}`}>
                      {log.status}
                    </span>
                  </div>
                  <p className="muted" style={{ margin: "3px 0" }}>
                    Target: <strong>{log.target}</strong> · Ref: <code>{log.referenceId}</code>
                  </p>
                  <small className="gold">{log.timestamp} · by {log.adminName}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Admin Settings */}
        <form className="panel stacked-form" style={{ padding: 24, alignSelf: "start" }} onSubmit={handleSave}>
          <h3 style={{ margin: 0 }}>Authority Settings</h3>
          <label>Admin Name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
          <label>Authority Role Title<input value={adminTitle} onChange={(e) => setAdminTitle(e.target.value)} /></label>
          <label>Contact Phone<input value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
          <label>
            Change Demo Password (optional)
            <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Min 6 characters" />
          </label>
          <button type="submit" className="btn btn-primary"><Save size={15} /> Save Authority Profile</button>
        </form>
      </div>
    </>
  );
}

/* =========================================================
   4. ADMIN PROVIDER VERIFICATION CENTER
   ========================================================= */
export function AdminProviderVerification() {
  const { users, reviewProviderVerification } = useApp();
  const providerUsers = users.filter((u) => u.role === "provider");

  const [filter, setFilter] = useState("All");
  const [inspecting, setInspecting] = useState(null);
  const [viewingDoc, setViewingDoc] = useState(null);
  const [docsChecked, setDocsChecked] = useState(false);
  const [rejectMode, setRejectMode] = useState(false);
  const [reason, setReason] = useState("");

  const filtered = providerUsers.filter((p) => {
    const st = p.verificationStatus || "Not Submitted";
    return filter === "All" || st === filter;
  });

  const openInspector = (provider) => {
    setInspecting(provider);
    setDocsChecked(false);
    setRejectMode(false);
    setReason("");
  };

  const handleApprove = () => {
    if (!inspecting) return;
    reviewProviderVerification(inspecting.id, "Verified");
    setInspecting(null);
  };

  const handleReject = () => {
    if (!inspecting) return;
    reviewProviderVerification(inspecting.id, "Rejected", reason);
    setInspecting(null);
    setReason("");
    setRejectMode(false);
  };

  return (
    <>
      <motion.div className="page-heading admin-clean-head" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <span className="section-topline" style={{ marginBottom: 6 }}>SVPI TRUST CONTROL</span>
        <h1 style={{ margin: 0 }}>Provider Identity Verification</h1>
        <p className="muted" style={{ marginTop: 6 }}>
          Inspect each provider's profile details and submitted documents before approving and issuing a permanent <code>SE-PRV-YYYY-XXXX</code> ID.
        </p>
      </motion.div>

      <div className="filter-pills-row">
        {["All", "Pending Verification", "Under Review", "Verified", "Rejected", "Not Submitted"].map((tab) => (
          <button
            key={tab}
            type="button"
            className={`filter-pill ${filter === tab ? "filter-pill-active" : ""}`}
            onClick={() => setFilter(tab)}
          >
            {tab} ({tab === "All" ? providerUsers.length : providerUsers.filter((p) => (p.verificationStatus || "Not Submitted") === tab).length})
          </button>
        ))}
      </div>

      <StaggerGrid className="admin-visual-grid">
        {filtered.map((p) => {
          const st = p.verificationStatus || "Not Submitted";
          const docCount = p.verificationDocuments?.length || 0;
          return (
            <StaggerItem key={p.id}>
              <SpotlightCard style={{ padding: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
                  <div className="avatar" style={{ width: 48, height: 48, fontSize: "1.1rem" }}>
                    {p.name[0].toUpperCase()}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                      <strong>{p.name}</strong>
                      <VerifiedBadge verified={st === "Verified"} size="sm" showLabel={false} />
                    </div>
                    <small className="muted" style={{ display: "block" }}>{p.businessName || p.title || "Service Provider"}</small>
                    {p.verifiedProviderId && <small className="gold" style={{ fontFamily: "monospace" }}>{p.verifiedProviderId}</small>}
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, gap: 8, flexWrap: "wrap" }}>
                  <span className={`status-pill ${st === "Verified" ? "status-completed" : st === "Rejected" ? "status-rejected" : "status-requested"}`}>
                    {st}
                  </span>
                  <small className="muted" style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <FileText size={13} /> {docCount} document(s)
                  </small>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: "100%", padding: "10px 14px", fontSize: "0.86rem" }}
                  onClick={() => openInspector(p)}
                >
                  <Eye size={15} /> Review Details & Documents
                </button>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </StaggerGrid>

      {/* Provider Details & Documents Inspection Modal */}
      <AnimatePresence>
        {inspecting && (
          <motion.div
            className="demo-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspecting(null)}
          >
            <motion.div
              className="verify-inspect-modal panel"
              initial={{ scale: 0.94, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="inspect-modal-header">
                <div>
                  <span className="section-topline" style={{ marginBottom: 4 }}>PROVIDER VERIFICATION DOSSIER</span>
                  <h2 style={{ margin: 0 }}>{inspecting.name}</h2>
                  <small className="muted">{inspecting.businessName || inspecting.title} · {inspecting.category || "Local Services"}</small>
                </div>
                <button type="button" className="eye-toggle-btn" onClick={() => setInspecting(null)} aria-label="Close">
                  <X size={20} />
                </button>
              </div>

              {/* Provider Details Grid */}
              <div className="inspect-details-grid">
                <div><small className="muted">Email</small><strong>{inspecting.email}</strong></div>
                <div><small className="muted">Phone</small><strong>{inspecting.phone || "—"}</strong></div>
                <div><small className="muted">Location</small><strong>{inspecting.location || "Chennai"}</strong></div>
                <div><small className="muted">Experience</small><strong>{inspecting.experience || "5 years"}</strong></div>
                <div><small className="muted">Current Status</small><strong className="gold">{inspecting.verificationStatus || "Not Submitted"}</strong></div>
                <div><small className="muted">Provider ID</small><strong style={{ fontFamily: "monospace" }}>{inspecting.verifiedProviderId || "Not yet issued"}</strong></div>
              </div>

              {inspecting.bio && (
                <p className="muted" style={{ fontSize: "0.88rem", margin: "12px 0", lineHeight: 1.6 }}>
                  {inspecting.bio}
                </p>
              )}

              {/* Submitted Documents List */}
              <div className="inspect-docs-section">
                <h4 style={{ margin: "0 0 10px", display: "flex", alignItems: "center", gap: 8 }}>
                  <FileText size={16} className="gold" /> Submitted Verification Documents
                </h4>
                {inspecting.verificationDocuments?.length ? (
                  <div style={{ display: "grid", gap: 8 }}>
                    {inspecting.verificationDocuments.map((doc) => (
                      <div key={doc.id} className="inspect-doc-row">
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          {doc.previewUrl ? (
                            <img
                              src={doc.previewUrl}
                              alt={doc.type}
                              style={{ width: 54, height: 38, objectFit: "cover", borderRadius: 6, border: "1px solid var(--border)" }}
                            />
                          ) : (
                            <FileText size={18} className="gold" />
                          )}
                          <div>
                            <strong>{doc.type}</strong>
                            <small className="muted" style={{ display: "block" }}>{doc.fileName} · Ref: {doc.refNumber}</small>
                          </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ padding: "6px 11px", fontSize: "0.76rem", minHeight: 32 }}
                            onClick={() => setViewingDoc(doc)}
                          >
                            <Eye size={13} /> View
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="inspect-doc-row">
                    <div>
                      <strong>Verification Note</strong>
                      <small className="muted" style={{ display: "block" }}>
                        {inspecting.verificationEvidence || "No documents uploaded yet."}
                      </small>
                    </div>
                  </div>
                )}
              </div>

              {/* Mandatory Admin Document Review Checkbox before Approving */}
              {inspecting.verificationStatus !== "Verified" && (
                <label className="inspect-confirm-check">
                  <input
                    type="checkbox"
                    checked={docsChecked}
                    onChange={(e) => setDocsChecked(e.target.checked)}
                  />
                  <span>I have reviewed the provider's details and submitted documents (Demo verification).</span>
                </label>
              )}

              {rejectMode && (
                <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
                  <input
                    className="filter-input-sm"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Enter rejection reason for provider..."
                  />
                  <button type="button" className="action-reject" onClick={handleReject}>
                    Confirm Rejection
                  </button>
                </div>
              )}

              <div className="inspect-modal-actions">
                {inspecting.verificationStatus !== "Verified" && (
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={!docsChecked}
                    style={{ opacity: docsChecked ? 1 : 0.45, cursor: docsChecked ? "pointer" : "not-allowed", flex: 1 }}
                    onClick={handleApprove}
                  >
                    <Check size={16} /> Approve & Issue Provider ID
                  </button>
                )}
                {inspecting.verificationStatus !== "Rejected" && !rejectMode && (
                  <button type="button" className="action-reject" onClick={() => setRejectMode(true)}>
                    <X size={15} /> Reject
                  </button>
                )}
                <button type="button" className="btn btn-outline" onClick={() => setInspecting(null)}>
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Document Viewer Lightbox Modal */}
      <AnimatePresence>
        {viewingDoc && (
          <motion.div
            className="demo-modal-backdrop"
            style={{ zIndex: 1100 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewingDoc(null)}
          >
            <motion.div
              className="doc-viewer-modal panel"
              initial={{ scale: 0.92, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 10 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="inspect-modal-header">
                <div>
                  <span className="section-topline" style={{ marginBottom: 4 }}>DOCUMENT VIEWER</span>
                  <h3 style={{ margin: 0 }}>{viewingDoc.type}</h3>
                  <small className="muted">{viewingDoc.fileName} · Ref: {viewingDoc.refNumber}</small>
                </div>
                <button type="button" className="eye-toggle-btn" onClick={() => setViewingDoc(null)} aria-label="Close document viewer">
                  <X size={20} />
                </button>
              </div>

              {viewingDoc.previewUrl && (viewingDoc.mimeType?.startsWith("image/") || viewingDoc.previewUrl.startsWith("data:image/")) ? (
                <div className="doc-viewer-image-wrap">
                  <img src={viewingDoc.previewUrl} alt={viewingDoc.type} />
                </div>
              ) : viewingDoc.previewUrl && (viewingDoc.mimeType === "application/pdf" || viewingDoc.previewUrl.startsWith("data:application/pdf")) ? (
                <div className="doc-viewer-image-wrap" style={{ height: "58vh" }}>
                  <iframe
                    src={viewingDoc.previewUrl}
                    title={viewingDoc.type}
                    style={{ width: "100%", height: "100%", border: 0, background: "#fff" }}
                  />
                </div>
              ) : (
                <div className="doc-viewer-sheet">
                  <div className="doc-sheet-badge"><FileText size={32} className="gold" /></div>
                  <h3 style={{ margin: "10px 0 4px" }}>{viewingDoc.type}</h3>
                  <p className="muted" style={{ margin: "0 0 16px", fontSize: "0.86rem" }}>
                    File: <strong>{viewingDoc.fileName}</strong>
                  </p>
                  <div className="doc-sheet-meta">
                    <div><small className="muted">Provider</small><strong>{inspecting?.name || "—"}</strong></div>
                    <div><small className="muted">Reference ID</small><strong style={{ fontFamily: "monospace" }}>{viewingDoc.refNumber}</strong></div>
                    <div><small className="muted">Uploaded On</small><strong>{viewingDoc.uploadedAt || "2026-12-25"}</strong></div>
                    <div><small className="muted">Status</small><strong className="gold">Ready for Review</strong></div>
                  </div>
                  <small className="muted" style={{ display: "block", marginTop: 16, fontSize: "0.75rem" }}>
                    Frontend Demo Document Preview (Upload an image file as a provider to see a live image preview here).
                  </small>
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
                {viewingDoc.previewUrl ? (
                  <a
                    href={viewingDoc.previewUrl}
                    download={viewingDoc.fileName || "document"}
                    className="btn btn-outline"
                  >
                    Download Uploaded File
                  </a>
                ) : <span />}
                <button type="button" className="btn btn-primary" onClick={() => setViewingDoc(null)}>
                  Close Document
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* =========================================================
   5. PUBLIC SHAREABLE PROVIDER IDENTITY PAGE
   ========================================================= */
export function PublicProviderProfile() {
  const { id } = useParams();
  const { getProviderIdentity, approvedServices, reviews, showToast } = useApp();
  const provider = getProviderIdentity(id);

  const provServices = approvedServices.filter(
    (s) => s.providerId === provider?.providerId || s.providerId === id || s.providerName === provider?.name
  );
  const provReviews = reviews.filter(
    (r) => r.providerId === provider?.providerId || r.providerId === id || r.providerName === provider?.name
  );
  const isVerified = provider?.verificationStatus === "Verified" && Boolean(provider?.verifiedProviderId);

  const handleCopy = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).catch(() => {});
    showToast("Public provider profile link copied!");
  };

  return (
    <div className="public-verify-shell">
      <header className="auth-v2-topbar">
        <Logo />
        <div style={{ display: "flex", gap: 10 }}>
          <Link to="/verify-id" className="auth-v2-back"><ShieldCheck size={15} /> Verify an ID</Link>
          <Link to="/" className="auth-v2-back"><ArrowLeft size={15} /> Home</Link>
        </div>
      </header>

      <div className="container" style={{ maxWidth: 1040, paddingBottom: 60 }}>
        {!provider ? (
          <div className="empty-state panel" style={{ marginTop: 40 }}>
            <h2>Provider profile not found</h2>
            <p className="muted">No provider matches identifier "{id}".</p>
            <Link to="/verify-id" className="btn btn-primary">Search Provider ID</Link>
          </div>
        ) : (
          <>
            <div className="digital-id-card id-card-provider panel">
              <div className="id-card-top">
                <div className={`id-avatar-ring ${isVerified ? "ring-gold" : ""}`}>
                  {provider.avatar ? <img src={provider.avatar} alt={provider.name} /> : <span>{provider.name[0]}</span>}
                </div>
                <div className="id-card-main">
                  <div className="id-badge-row">
                    {isVerified && <span className="digital-id-chip chip-gold">{provider.verifiedProviderId}</span>}
                    <VerifiedBadge verified={isVerified} />
                    <span className={`status-pill ${isVerified ? "status-completed" : "status-requested"}`}>
                      {provider.verificationStatus || "Pending Verification"}
                    </span>
                  </div>
                  <h2>{provider.name}</h2>
                  <p className="muted" style={{ margin: "4px 0 10px" }}>
                    {provider.businessName || provider.title} · {provider.location} · {provider.experience || "5+ years"}
                  </p>
                  {provider.verificationDate && (
                    <small className="gold">Verified on {provider.verificationDate} (Frontend Demo Verification)</small>
                  )}
                </div>
                <button type="button" className="btn btn-primary" onClick={handleCopy}>
                  <Share2 size={15} /> Share Profile
                </button>
              </div>
            </div>

            <div className="content-heading"><h2>Approved Services ({provServices.length})</h2></div>
            {provServices.length ? (
              <div className="providers-grid">
                {provServices.map((s) => <ProviderCard key={s.id} provider={s} />)}
              </div>
            ) : (
              <div className="empty-state panel">No Admin-approved services listed yet.</div>
            )}

            <div className="content-heading"><h2>Verified Customer Reviews ({provReviews.length})</h2></div>
            <div style={{ display: "grid", gap: 12 }}>
              {provReviews.length ? provReviews.map((rev) => (
                <div key={rev.id} className="review-item panel">
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <strong>{rev.customerName}</strong>
                    <span className="gold">{"★".repeat(rev.rating)}{"☆".repeat(5 - rev.rating)}</span>
                  </div>
                  <p style={{ margin: "6px 0" }}>{rev.comment}</p>
                  <small className="muted">{rev.serviceName} · {rev.createdAt}</small>
                </div>
              )) : <div className="empty-state panel">No reviews yet.</div>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   6. DEDICATED PROVIDER ID VERIFICATION LOOKUP PAGE
   ========================================================= */
export function VerifyProviderIdPage() {
  const { users } = useApp();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get("id") || "");
  const [searched, setSearched] = useState(Boolean(params.get("id")));

  const providers = users.filter((u) => u.role === "provider");
  const sampleIds = providers.filter((p) => p.verifiedProviderId).map((p) => p.verifiedProviderId);

  const match = query.trim()
    ? providers.find(
        (p) =>
          p.verifiedProviderId?.toLowerCase() === query.trim().toLowerCase() ||
          p.id?.toLowerCase() === query.trim().toLowerCase() ||
          p.name?.toLowerCase() === query.trim().toLowerCase()
      )
    : null;

  const handleSearch = (e) => {
    e.preventDefault();
    setSearched(true);
  };

  return (
    <div className="public-verify-shell">
      <header className="auth-v2-topbar">
        <Logo />
        <div style={{ display: "flex", gap: 10 }}>
          <Link to="/login" className="auth-v2-back">Sign in</Link>
          <Link to="/" className="auth-v2-back"><ArrowLeft size={15} /> Back to home</Link>
        </div>
      </header>

      <div className="container" style={{ maxWidth: 760, paddingBottom: 60 }}>
        <motion.div className="panel" style={{ padding: 32 }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <span className="section-topline">SERVEEASE VERIFIED PROFESSIONAL IDENTITY (SVPI)</span>
          <h1 style={{ margin: "0 0 8px", fontFamily: "Manrope, sans-serif" }}>Verify a Provider ID</h1>
          <p className="muted" style={{ margin: "0 0 20px" }}>
            Enter a ServeEase Provider ID (e.g., <code>SE-PRV-2026-0001</code>) to check its live verification status.
          </p>

          <form onSubmit={handleSearch} style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <div className="input-with-icon" style={{ flex: 1, minWidth: 220 }}>
              <Search size={17} />
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSearched(false); }}
                placeholder="Enter Provider ID (e.g., SE-PRV-2026-0001)"
              />
            </div>
            <button type="submit" className="btn btn-primary">Verify ID</button>
          </form>

          {sampleIds.length > 0 && (
            <div className="recent-searches-row" style={{ marginTop: 14, marginBottom: 0 }}>
              <small className="muted">Try verified demo IDs:</small>
              {sampleIds.map((sid) => (
                <button key={sid} type="button" className="recent-chip" onClick={() => { setQuery(sid); setSearched(true); }}>
                  {sid}
                </button>
              ))}
            </div>
          )}

          {searched && query.trim() && (
            <motion.div className="verify-result-box" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              {!match ? (
                <div>
                  <strong style={{ color: "#ff8a8a" }}>ID Not Found</strong>
                  <p className="muted" style={{ margin: "6px 0 0" }}>
                    No ServeEase provider record matches "{query.trim()}".
                  </p>
                </div>
              ) : (
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
                    <span className="digital-id-chip chip-gold">{match.verifiedProviderId || "Pending ID"}</span>
                    <VerifiedBadge verified={match.verificationStatus === "Verified"} />
                    <span className={`status-pill ${match.verificationStatus === "Verified" ? "status-completed" : match.verificationStatus === "Rejected" ? "status-rejected" : "status-requested"}`}>
                      {match.verificationStatus || "Not Submitted"}
                    </span>
                  </div>
                  <h3 style={{ margin: "0 0 6px" }}>{match.name}</h3>
                  <p className="muted" style={{ margin: "4px 0" }}>Business: {match.businessName || match.title}</p>
                  <p className="muted" style={{ margin: "4px 0" }}>Category: {match.category || "Local Services"} · Account Status: {match.status || "Active"}</p>
                  {match.verificationDate && <p className="gold" style={{ margin: "4px 0", fontSize: "0.86rem" }}>Verified on: {match.verificationDate}</p>}
                  <div style={{ marginTop: 14 }}>
                    <Link to={`/provider-profile/${match.verifiedProviderId || match.providerId || match.id}`} className="btn btn-outline">
                      Open Public Provider Profile →
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          <small className="muted" style={{ display: "block", marginTop: 22, fontSize: "0.78rem" }}>
            Note: This is a frontend-only demonstration verification system using browser localStorage, not a government-issued or independently certified identity.
          </small>
        </motion.div>
      </div>
    </div>
  );
}
