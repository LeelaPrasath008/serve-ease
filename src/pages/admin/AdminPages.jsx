import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../../context/AppContext";
import { categories } from "../../data/providers";
import {
  Check, X, Users, CalendarDays, ShieldCheck,
  AlertCircle, BriefcaseBusiness, TrendingUp, Star, Trash2, Search, ArrowRight
} from "lucide-react";
import {
  AnimatedCounter, SpotlightCard, StaggerGrid, StaggerItem, DonutRing, AnimatedLineChart
} from "../../components/common/MotionPrimitives";

function Heading({ title, badge }) {
  return (
    <motion.div className="page-heading admin-clean-head" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <span className="section-topline" style={{ marginBottom: 6 }}>{badge || "ADMIN CONTROL"}</span>
      <h1 style={{ margin: 0 }}>{title}</h1>
    </motion.div>
  );
}

function Stat({ label, value, prefix = "", icon, accent = "gold" }) {
  return (
    <SpotlightCard className="stat-card">
      <div className="stat-card-inner">
        <span className={`stat-icon-box stat-icon-${accent}`}>{icon}</span>
        <div>
          <strong><AnimatedCounter value={value} prefix={prefix} /></strong>
          <small>{label}</small>
        </div>
      </div>
    </SpotlightCard>
  );
}

const DEMO_REGISTRATIONS = [
  { label: "Jul", value: 18 },
  { label: "Aug", value: 29 },
  { label: "Sep", value: 35 },
  { label: "Oct", value: 48 },
  { label: "Nov", value: 62 },
  { label: "Dec", value: 84 }
];

const DEMO_PLATFORM_REVENUE = [
  { month: "Jul", value: 24500 },
  { month: "Aug", value: 31200 },
  { month: "Sep", value: 28900 },
  { month: "Oct", value: 39400 },
  { month: "Nov", value: 46800 },
  { month: "Dec", value: 54200 }
];

export function AdminDashboard() {
  const { users, services, bookings, reviews } = useApp();
  const [chartTab, setChartTab] = useState("revenue");

  const customersCount = users.filter((u) => u.role === "customer").length;
  const providersCount = users.filter((u) => u.role === "provider").length;
  const pendingProviders = users.filter((u) => u.role === "provider" && (u.verificationStatus === "Pending Verification" || u.verificationStatus === "Under Review")).length;
  const pendingServices = services.filter((s) => s.approvalStatus === "Pending").length;
  const approvedServicesCount = services.filter((s) => s.approvalStatus === "Approved").length;
  const completedBookingsCount = bookings.filter((b) => b.status === "Completed").length;
  const demoRevenue = bookings
    .filter((b) => b.status === "Completed")
    .reduce((sum, b) => sum + (Number(b.price) || 0), 0);

  const verificationRate = services.length ? (approvedServicesCount / services.length) * 100 : 0;
  const completionRate = bookings.length ? (completedBookingsCount / bookings.length) * 100 : 0;
  const maxVal = Math.max(...DEMO_PLATFORM_REVENUE.map((d) => d.value));

  return (
    <>
      <Heading title="Command Center" badge="ADMIN OVERVIEW" />

      {/* Interactive Quick-Action Cards (Visual, Zero Clutter) */}
      <div className="admin-action-strip">
        <Link to="/admin/verifications" className="admin-action-tile panel">
          <span className="admin-action-icon gold-bg"><ShieldCheck size={22} /></span>
          <div style={{ flex: 1 }}>
            <strong>Provider IDs</strong>
            <small className="muted">{pendingProviders} pending</small>
          </div>
          {pendingProviders > 0 && <span className="pulse-count-pill">{pendingProviders}</span>}
          <ArrowRight size={17} className="gold" />
        </Link>

        <Link to="/admin/providers" className="admin-action-tile panel">
          <span className="admin-action-icon emerald-bg"><BriefcaseBusiness size={22} /></span>
          <div style={{ flex: 1 }}>
            <strong>Service Approvals</strong>
            <small className="muted">{pendingServices} pending</small>
          </div>
          {pendingServices > 0 && <span className="pulse-count-pill">{pendingServices}</span>}
          <ArrowRight size={17} className="gold" />
        </Link>

        <Link to="/admin/bookings" className="admin-action-tile panel">
          <span className="admin-action-icon teal-bg"><CalendarDays size={22} /></span>
          <div style={{ flex: 1 }}>
            <strong>Live Bookings</strong>
            <small className="muted">{bookings.length} total</small>
          </div>
          <ArrowRight size={17} className="gold" />
        </Link>
      </div>

      {/* Clean 4-Card KPI Row */}
      <StaggerGrid className="stats-grid">
        <StaggerItem><Stat label="Customers" value={customersCount} icon={<Users />} /></StaggerItem>
        <StaggerItem><Stat label="Providers" value={providersCount} icon={<ShieldCheck />} /></StaggerItem>
        <StaggerItem><Stat label="Services" value={services.length} icon={<BriefcaseBusiness />} /></StaggerItem>
        <StaggerItem><Stat label="Revenue (Demo)" value={demoRevenue} prefix="₹" icon={<TrendingUp />} /></StaggerItem>
      </StaggerGrid>

      {/* Interactive Tabbed Analytics Deck */}
      <div className="panel overview-panel" style={{ padding: 24 }}>
        <div className="admin-deck-header">
          <div className="admin-deck-tabs">
            {[
              ["revenue", "Revenue & Growth"],
              ["health", "Platform Health"],
              ["categories", "Service Mix"]
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`admin-deck-tab ${chartTab === id ? "active" : ""}`}
                onClick={() => setChartTab(id)}
              >
                {chartTab === id && (
                  <motion.span layoutId="adminDeckPill" className="admin-deck-pill" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <span>{label}</span>
              </button>
            ))}
          </div>
          <span className="demo-badge">Demo Analytics</span>
        </div>

        <AnimatePresence mode="wait">
          {chartTab === "revenue" && (
            <motion.div key="rev" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="admin-overview-grid" style={{ marginTop: 18 }}>
              <div>
                <h3 style={{ margin: "0 0 12px", fontSize: "1rem" }}>Monthly Revenue</h3>
                <div className="animated-bar-chart">
                  {DEMO_PLATFORM_REVENUE.map((item, idx) => {
                    const pct = Math.round((item.value / maxVal) * 100);
                    return (
                      <div key={item.month} className="chart-col">
                        <small className="chart-val">₹{(item.value / 1000).toFixed(0)}k</small>
                        <div className="chart-track">
                          <motion.div className="chart-fill chart-fill-gold" initial={{ height: 0 }} animate={{ height: `${pct}%` }} transition={{ duration: 0.7, delay: idx * 0.07 }} />
                        </div>
                        <small className="muted">{item.month}</small>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div>
                <h3 style={{ margin: "0 0 12px", fontSize: "1rem" }}>User Registrations</h3>
                <AnimatedLineChart data={DEMO_REGISTRATIONS} color="#d8bd82" height={170} />
              </div>
            </motion.div>
          )}

          {chartTab === "health" && (
            <motion.div key="health" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="donut-row-grid" style={{ marginTop: 22, marginBottom: 0 }}>
              <div className="wizard-summary-box" style={{ padding: 20 }}>
                <DonutRing percent={verificationRate} label="Services Approved" sublabel={`${approvedServicesCount} / ${services.length} live`} color="#d8bd82" />
              </div>
              <div className="wizard-summary-box" style={{ padding: 20 }}>
                <DonutRing percent={completionRate} label="Jobs Completed" sublabel={`${completedBookingsCount} / ${bookings.length} done`} color="#35d18a" />
              </div>
            </motion.div>
          )}

          {chartTab === "categories" && (
            <motion.div key="cat" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} style={{ marginTop: 18, display: "grid", gap: 12 }}>
              {categories.slice(0, 6).map((cat) => {
                const count = services.filter((s) => s.category === cat.id).length;
                const pct = services.length ? Math.round((count / services.length) * 100) : 0;
                return (
                  <div className="stat-bar-row" key={cat.id} style={{ marginBottom: 4 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span>{cat.name}</span>
                      <strong>{count}</strong>
                    </div>
                    <div className="mini-progress">
                      <motion.div className="mini-progress-fill" initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.6 }} />
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export function ManageProviders() {
  const { services, setServiceApproval } = useApp();
  const [filter, setFilter] = useState("All");
  const [rejectingId, setRejectingId] = useState(null);
  const [reason, setReason] = useState("");

  const filtered = services.filter((s) => filter === "All" || s.approvalStatus === filter);

  const confirmReject = (id) => {
    setServiceApproval(id, "Rejected", reason.trim() || "Please update service details.");
    setRejectingId(null);
    setReason("");
  };

  return (
    <>
      <Heading title="Service Approvals" badge="SERVICE REVIEW LAB" />

      <div className="filter-pills-row">
        {["All", "Pending", "Approved", "Rejected"].map((tab) => (
          <button key={tab} type="button" className={`filter-pill ${filter === tab ? "filter-pill-active" : ""}`} onClick={() => setFilter(tab)}>
            {tab} ({tab === "All" ? services.length : services.filter((s) => s.approvalStatus === tab).length})
          </button>
        ))}
      </div>

      <StaggerGrid className="admin-visual-grid">
        {filtered.map((s) => (
          <StaggerItem key={s.id}>
            <SpotlightCard className="admin-service-card">
              <div className="admin-service-thumb">
                <img src={s.image} alt={s.title} />
                <span className={`status-pill admin-thumb-pill ${s.approvalStatus === "Approved" ? "status-completed" : s.approvalStatus === "Rejected" ? "status-rejected" : "status-requested"}`}>
                  {s.approvalStatus}
                </span>
              </div>
              <div className="admin-service-body">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                  <strong style={{ fontSize: "1rem" }}>{s.title || s.serviceName}</strong>
                  <strong className="gold">₹{s.price}</strong>
                </div>
                <small className="muted">{s.providerName || s.name} · {s.location}</small>

                <div className="row-actions" style={{ marginTop: 14 }}>
                  {s.approvalStatus !== "Approved" && (
                    <button className="action-accept" style={{ flex: 1, justifyContent: "center" }} onClick={() => setServiceApproval(s.id, "Approved")}>
                      <Check size={15} /> Approve
                    </button>
                  )}
                  {s.approvalStatus !== "Rejected" && (
                    <button className="action-reject" style={{ flex: 1, justifyContent: "center" }} onClick={() => setRejectingId(rejectingId === s.id ? null : s.id)}>
                      <X size={15} /> Reject
                    </button>
                  )}
                </div>

                {rejectingId === s.id && (
                  <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
                    <input
                      className="filter-input-sm"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Reason for rejection..."
                    />
                    <button type="button" className="action-reject" onClick={() => confirmReject(s.id)}>Confirm Reject</button>
                  </div>
                )}
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </>
  );
}

export function ManageCustomers() {
  const { users } = useApp();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const list = users.filter((u) => {
    if (u.role === "admin") return false;
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const q = search.toLowerCase();
    return matchesRole && (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  });

  return (
    <>
      <Heading title="Users Directory" badge="COMMUNITY" />
      <div className="discover-toolbar panel" style={{ marginBottom: 18 }}>
        <div className="search-box">
          <Search size={18} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..." />
        </div>
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="all">All roles</option>
          <option value="customer">Customers</option>
          <option value="provider">Providers</option>
        </select>
      </div>

      <StaggerGrid className="admin-visual-grid">
        {list.map((u) => (
          <StaggerItem key={u.id}>
            <SpotlightCard style={{ padding: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div className="avatar" style={{ width: 46, height: 46, fontSize: "1.1rem" }}>
                  {u.name[0].toUpperCase()}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <strong style={{ display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{u.name}</strong>
                  <small className="muted" style={{ display: "block" }}>{u.location || "Chennai"}</small>
                  {u.digitalId && <small className="gold" style={{ fontFamily: "monospace" }}>{u.digitalId}</small>}
                </div>
                <span className={`status-pill ${u.role === "provider" ? "status-accepted" : "status-completed"}`}>{u.role}</span>
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </>
  );
}

export function ManageBookings() {
  const { bookings } = useApp();
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const filtered = bookings.filter((b) => {
    const matchesStatus = statusFilter === "All" || b.status === statusFilter;
    const q = search.toLowerCase();
    return matchesStatus && (!q || b.service.toLowerCase().includes(q) || b.customer.toLowerCase().includes(q) || b.provider.toLowerCase().includes(q));
  });

  return (
    <>
      <Heading title="Platform Bookings" badge="OPERATIONS" />
      <div className="discover-toolbar panel" style={{ marginBottom: 14 }}>
        <div className="search-box">
          <Search size={18} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search bookings..." />
        </div>
      </div>
      <div className="filter-pills-row">
        {["All", "Requested", "Accepted", "In Progress", "Completed", "Cancelled", "Rejected"].map((st) => (
          <button key={st} type="button" className={`filter-pill ${statusFilter === st ? "filter-pill-active" : ""}`} onClick={() => setStatusFilter(st)}>
            {st}
          </button>
        ))}
      </div>
      <StaggerGrid className="admin-visual-grid">
        {filtered.map((b) => (
          <StaggerItem key={b.id}>
            <SpotlightCard style={{ padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <strong>{b.service}</strong>
                <span className={`status-pill status-${b.status.toLowerCase().replace(" ", "-")}`}>{b.status}</span>
              </div>
              <p className="muted" style={{ margin: "0 0 8px", fontSize: "0.86rem" }}>
                {b.customer} → {b.provider}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <small className="muted">{b.date} · {b.time}</small>
                <strong className="gold">₹{b.price}</strong>
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </>
  );
}

export function ManageComplaints() {
  const { reviews, deleteReview, reports, requestProviderReportVerification, resolveReport, restoreProvider, users } = useApp();
  const [tab, setTab] = useState("reports");

  return (
    <>
      <Heading title="Trust & Safety Center" badge="DISPUTES & REVIEWS" />

      <div className="admin-deck-tabs" style={{ marginBottom: 20 }}>
        <button type="button" className={`admin-deck-tab ${tab === "reports" ? "active" : ""}`} onClick={() => setTab("reports")}>
          {tab === "reports" && <motion.span layoutId="safetyTab" className="admin-deck-pill" />}
          <span>Provider Reports ({reports.length})</span>
        </button>
        <button type="button" className={`admin-deck-tab ${tab === "reviews" ? "active" : ""}`} onClick={() => setTab("reviews")}>
          {tab === "reviews" && <motion.span layoutId="safetyTab" className="admin-deck-pill" />}
          <span>Review Moderation ({reviews.length})</span>
        </button>
      </div>

      {tab === "reports" ? (
        <StaggerGrid className="admin-visual-grid">
          {reports.length ? (
            reports.map((rep) => {
              const provUser = users.find((u) => u.role === "provider" && (u.providerId === rep.providerId || u.name === rep.providerName));
              const isRemoved = provUser?.status === "Removed";
              return (
                <StaggerItem key={rep.id}>
                  <SpotlightCard style={{ padding: 20 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <strong className="gold">{rep.id} · {rep.category}</strong>
                      <span className={`status-pill ${rep.status === "Provider Removed" ? "status-rejected" : rep.status === "Dismissed" ? "status-completed" : "status-requested"}`}>
                        {rep.status}
                      </span>
                    </div>

                    <small className="muted" style={{ display: "block", marginBottom: 8 }}>
                      Customer: <strong>{rep.customerName}</strong> → Provider: <strong>{rep.providerName}</strong> (Booking {rep.bookingId})
                    </small>

                    <p style={{ margin: "0 0 10px", fontSize: "0.88rem", lineHeight: 1.55 }}>
                      "{rep.description}"
                    </p>

                    {rep.providerResponse && (
                      <div className="wizard-summary-box" style={{ marginBottom: 12, padding: 10 }}>
                        <small className="gold" style={{ display: "block", fontWeight: 700 }}>Provider's Response:</small>
                        <small className="muted">"{rep.providerResponse}"</small>
                      </div>
                    )}

                    <div className="row-actions" style={{ marginTop: 10 }}>
                      {rep.status === "Open" && (
                        <button type="button" className="action-accept" onClick={() => requestProviderReportVerification(rep.id)}>
                          <ShieldCheck size={14} /> Verify with Provider
                        </button>
                      )}
                      {["Open", "Awaiting Provider Response", "Provider Responded"].includes(rep.status) && (
                        <>
                          <button type="button" className="btn btn-outline" style={{ padding: "7px 10px", fontSize: "0.76rem" }} onClick={() => resolveReport(rep.id, "warn")}>
                            Issue Warning
                          </button>
                          <button type="button" className="action-reject" onClick={() => resolveReport(rep.id, "remove")}>
                            <Trash2 size={14} /> Remove Provider
                          </button>
                          <button type="button" className="btn btn-outline" style={{ padding: "7px 10px", fontSize: "0.76rem" }} onClick={() => resolveReport(rep.id, "dismiss")}>
                            Dismiss
                          </button>
                        </>
                      )}
                      {isRemoved && (
                        <button type="button" className="action-accept" onClick={() => restoreProvider(rep.providerId || rep.providerName)}>
                          Restore Provider
                        </button>
                      )}
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              );
            })
          ) : (
            <div className="empty-state panel">No customer reports filed.</div>
          )}
        </StaggerGrid>
      ) : (
        <StaggerGrid className="admin-visual-grid">
          {reviews.length ? (
            reviews.map((rev) => (
              <StaggerItem key={rev.id}>
                <SpotlightCard style={{ padding: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <strong>{rev.customerName}</strong>
                    <span className="rating"><Star size={14} fill="currentColor" /> {rev.rating}.0</span>
                  </div>
                  <p style={{ margin: "0 0 10px", fontSize: "0.9rem" }}>"{rev.comment}"</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <small className="muted">{rev.providerName}</small>
                    <button type="button" className="action-reject" onClick={() => deleteReview(rev.id)}>
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))
          ) : (
            <div className="empty-state panel">No reviews yet.</div>
          )}
        </StaggerGrid>
      )}
    </>
  );
}
