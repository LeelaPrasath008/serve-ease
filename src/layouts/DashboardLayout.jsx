
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import Logo from "../components/common/Logo";
import {
  LayoutDashboard, Search, CalendarDays, Heart, UserRound,
  BriefcaseBusiness, Clock, Star, Users, ShieldCheck,
  ClipboardList, MessageSquareWarning, LogOut, Bell, Menu, X
} from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

const configs = {
  customer: {
    title: "Customer workspace",
    items: [
      ["Overview", "/customer", LayoutDashboard],
      ["Discover services", "/customer/discover", Search],
      ["My bookings", "/customer/bookings", CalendarDays],
      ["Favourites", "/customer/favourites", Heart],
      ["My profile", "/customer/profile", UserRound]
    ]
  },
  provider: {
    title: "Provider workspace",
    items: [
      ["Overview", "/provider", LayoutDashboard],
      ["Booking requests", "/provider/requests", ClipboardList],
      ["My services", "/provider/services", BriefcaseBusiness],
      ["Availability", "/provider/availability", Clock],
      ["My profile", "/provider/profile", UserRound]
    ]
  },
  admin: {
    title: "Administration",
    items: [
      ["Overview", "/admin", LayoutDashboard],
      ["Providers", "/admin/providers", ShieldCheck],
      ["Customers", "/admin/customers", Users],
      ["Bookings", "/admin/bookings", CalendarDays],
      ["Complaints", "/admin/complaints", MessageSquareWarning]
    ]
  }
};

export default function DashboardLayout({ role }) {
  const { user, logout, notifications } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const config = configs[role];

  const leave = () => {
    logout();
    navigate("/");
  };

  return (
    <motion.div className="dashboard-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
      <motion.aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`} initial={{ x: -24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.55, ease: "easeOut" }}>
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
            <div><strong>{user?.name || `Demo ${role}`}</strong><small>{role}</small></div>
          </div>
          <button className="logout-button" onClick={leave}><LogOut size={18} /> Sign out</button>
        </div>
      </motion.aside>

      {mobileOpen && <button className="sidebar-scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu" />}

      <motion.main className="dashboard-main" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.08 }}>
        <header className="dashboard-topbar">
          <button className="mobile-menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">
            {mobileOpen ? <X /> : <Menu />}
          </button>
          <div className="topbar-breadcrumb">ServeEase <span>/</span> {role}</div>
          <div className="topbar-actions">
            <button className="notification-button" title={`${notifications.length} notifications`}><Bell size={19} />{notifications.length > 0 && <i />}</button>
            <div className="topbar-avatar">{(user?.name || role).slice(0, 1).toUpperCase()}</div>
          </div>
        </header>
        <motion.div className="dashboard-content" key={window.location.pathname} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42, ease: "easeOut" }}><Outlet /></motion.div>
      </motion.main>
    </motion.div>
  );
}
