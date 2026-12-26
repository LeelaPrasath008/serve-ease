import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import Logo from "../components/common/Logo";
import {
  LayoutDashboard, Search, CalendarDays, Heart, UserRound,
  BriefcaseBusiness, Clock, Users, ShieldCheck,
  ClipboardList, MessageSquareWarning, LogOut, Bell, Menu, X, RotateCcw, CheckCheck
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const configs = {
  customer: {
    title: "Customer Workspace",
    badge: "Verified Member",
    items: [
      ["Overview", "/customer", LayoutDashboard],
      ["Discover services", "/customer/discover", Search],
      ["My bookings", "/customer/bookings", CalendarDays],
      ["Favourites", "/customer/favourites", Heart],
      ["My Digital Profile", "/customer/profile", UserRound],
      ["Verify Provider ID", "/verify-id", ShieldCheck]
    ]
  },
  provider: {
    title: "Provider Studio",
    badge: "Pro Partner",
    items: [
      ["Overview", "/provider", LayoutDashboard],
      ["Booking requests", "/provider/requests", ClipboardList],
      ["My services", "/provider/services", BriefcaseBusiness],
      ["Availability", "/provider/availability", Clock],
      ["Identity Studio", "/provider/profile", UserRound]
    ]
  },
  admin: {
    title: "Admin Command",
    badge: "System Admin",
    items: [
      ["Overview", "/admin", LayoutDashboard],
      ["Verify Providers", "/admin/verifications", ShieldCheck],
      ["Service approvals", "/admin/providers", BriefcaseBusiness],
      ["Users directory", "/admin/customers", Users],
      ["All bookings", "/admin/bookings", CalendarDays],
      ["Reviews & reports", "/admin/complaints", MessageSquareWarning],
      ["Authority Profile", "/admin/profile", UserRound]
    ]
  }
};

export default function DashboardLayout({ role }) {
  const { user, logout, notifications, markAllNotificationsRead, resetDemoData, toast } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const config = configs[role];

  const roleNotifications = notifications.filter((n) => !n.role || n.role === role);
  const unreadCount = roleNotifications.filter((n) => !n.read).length;

  const leave = () => {
    logout();
    navigate("/");
  };

  return (
    <motion.div
      className={`dashboard-shell theme-${role}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <motion.aside
        className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}
        initial={{ x: -24, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="sidebar-brand"><Logo /></div>
        <p className="sidebar-caption">{config.title}</p>
        <nav className="sidebar-nav">
          {config.items.map(([label, path, Icon]) => (
            <NavLink key={path} end={path === `/${role}`} to={path} onClick={() => setMobileOpen(false)}>
              <Icon size={19} /> <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="avatar">{(user?.name || role).slice(0, 1).toUpperCase()}</div>
            <div>
              <strong>{user?.name || `Demo ${role}`}</strong>
              <small style={{ textTransform: "capitalize" }}>{config.badge}</small>
            </div>
          </div>
          <button className="logout-button" onClick={leave}><LogOut size={18} /> Sign out</button>
          <button
            className="reset-demo-button"
            onClick={resetDemoData}
            title="Reset simulated localStorage demo data"
          >
            <RotateCcw size={14} /> Reset demo data
          </button>
        </div>
      </motion.aside>

      {mobileOpen && <button className="sidebar-scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu" />}

      <motion.main
        className="dashboard-main"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.05 }}
      >
        <header className="dashboard-topbar">
          <button className="mobile-menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">
            {mobileOpen ? <X /> : <Menu />}
          </button>
          <div className="topbar-breadcrumb">
            ServeEase <span>/</span> <strong style={{ textTransform: "capitalize" }}>{role}</strong>
            <span className="role-topbar-badge">{config.badge}</span>
          </div>
          <div className="topbar-actions" style={{ position: "relative" }}>
            <motion.button
              className="notification-button"
              onClick={() => setNotifOpen((o) => !o)}
              title={`${unreadCount} unread notifications`}
              whileTap={{ scale: 0.92 }}
            >
              <Bell size={19} />
              {unreadCount > 0 && <i />}
            </motion.button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  className="notif-dropdown panel"
                  initial={{ opacity: 0, y: -10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="notif-header">
                    <strong>Notifications ({unreadCount})</strong>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        className="notif-mark-btn"
                        onClick={() => markAllNotificationsRead(role)}
                      >
                        <CheckCheck size={14} /> Mark read
                      </button>
                    )}
                  </div>
                  <div className="notif-list">
                    {roleNotifications.length ? (
                      roleNotifications.slice(0, 6).map((n) => (
                        <div key={n.id} className={`notif-item ${n.read ? "" : "notif-unread"}`}>
                          <p>{n.message}</p>
                          <small className="muted">{n.time}</small>
                        </div>
                      ))
                    ) : (
                      <p className="muted" style={{ padding: "12px", margin: 0 }}>No notifications yet.</p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="topbar-avatar">{(user?.name || role).slice(0, 1).toUpperCase()}</div>
          </div>
        </header>

        <motion.div
          className="dashboard-content"
          key={location.pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </motion.main>

      {/* Mobile-First Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {config.items.slice(0, 5).map(([label, path, Icon]) => (
          <NavLink key={`mob-${path}`} end={path === `/${role}`} to={path} className="mobile-bottom-item">
            <Icon size={20} />
            <span>{label.split(" ")[0]}</span>
          </NavLink>
        ))}
      </nav>

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className={`toast-banner toast-${toast.type || "success"}`}
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
