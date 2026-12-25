import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, CalendarDays,
  Check, CheckCircle2, ChevronDown, Clock3, CreditCard, FileText, Filter,
  Grid2X2, Hammer, Headphones, Home, LayoutDashboard, LogOut, Menu,
  MessageSquare, MoreHorizontal, Plus, Search, Settings, ShieldCheck,
  Star, TrendingUp, Users, Wrench, X, Zap, Droplets, Paintbrush,
  BriefcaseBusiness, MapPin, CircleAlert, CalendarCheck, UserRound,
  ClipboardList, BadgeCheck, Ban, Eye, SlidersHorizontal
} from "lucide-react";
import "./Dashboard.css";

const seedBookings = [
  { id: "SE-2048", service: "Home Cleaning", customer: "Priya Sharma", provider: "Meena Home Care", date: "Today, 10:30 AM", amount: "₹1,200", status: "Accepted", initials: "PS" },
  { id: "SE-2047", service: "Electrical Repair", customer: "Rahul M", provider: "Arun Kumar", date: "Today, 2:00 PM", amount: "₹850", status: "Requested", initials: "RM" },
  { id: "SE-2046", service: "Plumbing", customer: "Divya R", provider: "Manoj Plumbing", date: "Tomorrow, 11:00 AM", amount: "₹650", status: "In Progress", initials: "DR" },
  { id: "SE-2045", service: "Wall Painting", customer: "Karthik S", provider: "ColorCraft Team", date: "Dec 27, 9:00 AM", amount: "₹3,500", status: "Completed", initials: "KS" },
  { id: "SE-2044", service: "Appliance Repair", customer: "Nisha P", provider: "QuickFix Services", date: "Dec 26, 4:30 PM", amount: "₹950", status: "Rejected", initials: "NP" },
];

const serviceItems = [
  { name: "Home Cleaning", category: "Cleaning", price: "₹1,200", icon: SparkleIcon, state: "Active", bookings: 38 },
  { name: "Electrical Repair", category: "Electrical", price: "₹850", icon: Zap, state: "Active", bookings: 24 },
  { name: "Plumbing", category: "Plumbing", price: "₹650", icon: Droplets, state: "Active", bookings: 19 },
  { name: "Wall Painting", category: "Painting", price: "₹3,500", icon: Paintbrush, state: "Paused", bookings: 12 },
];

function SparkleIcon(props) { return <Activity {...props} />; }

const providersSeed = [
  { name: "Arun Kumar", service: "Electrical specialist", area: "Anna Nagar", rating: "4.9", jobs: 180, status: "Pending", initials: "AK" },
  { name: "Meena Home Care", service: "Home cleaning", area: "KK Nagar", rating: "4.8", jobs: 142, status: "Approved", initials: "MH" },
  { name: "Manoj Plumbing", service: "Plumbing specialist", area: "Velachery", rating: "5.0", jobs: 95, status: "Approved", initials: "MP" },
  { name: "ColorCraft Team", service: "Painting services", area: "Adyar", rating: "4.7", jobs: 76, status: "Pending", initials: "CC" },
];

const customerMenu = [
  ["Overview", LayoutDashboard], ["Find Services", Search], ["My Bookings", CalendarDays],
  ["Favourites", Star], ["Messages", MessageSquare], ["My Reviews", MessageSquare], ["Profile", UserRound],
];
const providerMenu = [
  ["Overview", LayoutDashboard], ["Booking Requests", ClipboardList], ["My Services", Wrench],
  ["Availability", CalendarDays], ["Reviews", Star], ["Earnings", TrendingUp], ["Profile", UserRound],
];
const adminMenu = [
  ["Overview", LayoutDashboard], ["Bookings", CalendarDays], ["Providers", BadgeCheck],
  ["Customers", Users], ["Categories", Grid2X2], ["Complaints", MessageSquare],
  ["Reports", TrendingUp], ["Settings", Settings],
];

const roleInfo = {
  customer: { label: "Customer", title: "Your home, taken care of.", subtitle: "Find trusted professionals and keep every booking in one place.", menu: customerMenu, initials: "LP" },
  provider: { label: "Service Provider", title: "Good work starts here.", subtitle: "Manage your services, appointments and customer relationships.", menu: providerMenu, initials: "AK" },
  admin: { label: "Administrator", title: "Platform overview.", subtitle: "A clear view of the ServeEase service ecosystem.", menu: adminMenu, initials: "AD" },
};

function StatusPill({ status }) {
  const cls = status.toLowerCase().replaceAll(" ", "-");
  return <span className={`se-status ${cls}`}><i />{status}</span>;
}

function MetricCard({ label, value, change, icon: Icon, index }) {
  return (
    <motion.article className="se-metric" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.07 }}>
      <div className="se-metric-top"><span>{label}</span><span className="se-metric-icon"><Icon size={18} /></span></div>
      <strong>{value}</strong>
      <div className="se-metric-foot"><span className="se-positive"><TrendingUp size={13} /> {change}</span><span>vs last month</span></div>
    </motion.article>
  );
}

function Dashboard({ role = "customer" }) {
  const [active, setActive] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [bookings, setBookings] = useState(seedBookings);
  const [providers, setProviders] = useState(providersSeed);
  const [modal, setModal] = useState("");
  const [toast, setToast] = useState("");
  const [selectedService, setSelectedService] = useState("Home Cleaning");
  const [selectedDate, setSelectedDate] = useState("2026-12-28");
  const [selectedSlot, setSelectedSlot] = useState("10:00 AM");
  const [mobileMenu, setMobileMenu] = useState(false);

  const info = roleInfo[role] || roleInfo.customer;
  const visibleBookings = useMemo(() => bookings.filter((b) => {
    const matchesSearch = `${b.id} ${b.service} ${b.customer} ${b.provider}`.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || b.status === filter;
    return matchesSearch && matchesFilter;
  }), [bookings, search, filter]);

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const updateBooking = (id, status) => {
    setBookings((items) => items.map((item) => item.id === id ? { ...item, status } : item));
    notify(`Booking ${id} marked ${status.toLowerCase()}.`);
  };

  const approveProvider = (name, status) => {
    setProviders((items) => items.map((item) => item.name === name ? { ...item, status } : item));
    notify(`${name} ${status.toLowerCase()}.`);
  };

  const createBooking = (event) => {
    event.preventDefault();
    const id = `SE-${2050 + bookings.length}`;
    setBookings((items) => [{ id, service: selectedService, customer: "You", provider: "Awaiting provider", date: `${selectedDate}, ${selectedSlot}`, amount: selectedService === "Home Cleaning" ? "₹1,200" : "₹850", status: "Requested", initials: "LP" }, ...items]);
    setModal("");
    setActive("My Bookings");
    notify("Your booking request has been submitted.");
  };

  const pageTitle = active === "Overview" ? "Overview" : active;
  const greeting = role === "customer" ? "Good morning" : role === "provider" ? "Welcome back" : "Good morning";

  return (
    <div className="se-dashboard">
      <aside className={`se-sidebar ${sidebarOpen ? "open" : ""}`}>
        <a className="se-brand" href="/"><span className="se-brand-mark">S</span><span>Serve<span>Ease.</span></span></a>
        <div className="se-workspace"><span className="se-workspace-avatar">{info.initials}</span><span><b>{info.label} workspace</b><small>ServeEase platform</small></span><ChevronDown size={15} /></div>
        <div className="se-nav-label">WORKSPACE</div>
        <nav className="se-nav">
          {info.menu.map(([label, Icon]) => (
            <button key={label} className={active === label ? "active" : ""} onClick={() => { setActive(label); setSidebarOpen(false); }}>
              <Icon size={18} /><span>{label}</span>{label === "Booking Requests" && role === "provider" && <i className="se-nav-count">3</i>}
            </button>
          ))}
        </nav>
        <div className="se-sidebar-bottom">
          <div className="se-help-card"><span className="se-help-icon"><Headphones size={17} /></span><b>Need a hand?</b><p>Our support team is here to help.</p><button onClick={() => notify("Support request panel coming soon.")}>Contact support <ArrowUpRight size={13} /></button></div>
          <button className="se-nav-link" onClick={() => { window.location.href = "/"; }}><LogOut size={17} /> Back to website</button>
        </div>
      </aside>

      <main className="se-main">
        <header className="se-topbar">
          <button className="se-icon-button se-mobile-toggle" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle navigation"><Menu size={20} /></button>
          <div className="se-breadcrumb"><span>Workspace</span><i>/</i><b>{pageTitle}</b></div>
          <div className="se-top-actions">
            <label className="se-search"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search anything..." /><kbd>⌘ K</kbd></label>
            <button className="se-icon-button" onClick={() => notify("You're all caught up.")} aria-label="Notifications"><Bell size={18} /><i className="se-notification-dot" /></button>
            <button className="se-profile-chip" onClick={() => setActive("Profile")}><span>{info.initials}</span><b>{role === "customer" ? "Leela P." : role === "provider" ? "Arun Kumar" : "Admin"}</b><ChevronDown size={14} /></button>
          </div>
        </header>

        <div className="se-content">
          <div className="se-welcome-row">
            <div><span className="se-overline">THURSDAY, DECEMBER 25, 2026</span><h1>{greeting}, {role === "customer" ? "Leela" : role === "provider" ? "Arun" : "Admin"} <span>✦</span></h1><p>{info.subtitle}</p></div>
            {role === "customer" && <button className="se-primary-button" onClick={() => setModal("booking")}><Plus size={17} /> New booking</button>}
            {role === "provider" && <button className="se-primary-button" onClick={() => setActive("Availability")}><Plus size={17} /> Manage availability</button>}
            {role === "admin" && <button className="se-primary-button" onClick={() => setActive("Reports")}><ArrowUpRight size={17} /> View reports</button>}
          </div>

          {active === "Overview" && (
            <>
              <section className="se-metrics-grid">
                {(role === "customer" ? [
                  ["Total bookings", "12", "+18%", CalendarCheck], ["Upcoming", "03", "+2", Clock3], ["Completed", "09", "+12%", CheckCircle2], ["Saved providers", "06", "+1", Star],
                ] : role === "provider" ? [
                  ["New requests", "08", "+12%", ClipboardList], ["Upcoming jobs", "05", "+3", CalendarDays], ["Completed jobs", "86", "+16%", CheckCircle2], ["This month", "₹42,800", "+14%", CreditCard],
                ] : [
                  ["Total bookings", "1,284", "+18%", CalendarDays], ["Active providers", "86", "+12%", Users], ["Customers", "2,450", "+21%", UserRound], ["Platform revenue", "₹8.4L", "+16%", CreditCard],
                ]).map(([label, value, change, Icon], index) => <MetricCard key={label} {...{ label, value, change, icon: Icon, index }} />)}
              </section>

              <section className="se-panel-grid">
                <div className="se-panel se-chart-panel">
                  <div className="se-panel-heading"><div><span className="se-overline">{role === "admin" ? "PLATFORM ACTIVITY" : role === "provider" ? "YOUR PERFORMANCE" : "YOUR ACTIVITY"}</span><h2>{role === "admin" ? "Booking overview" : role === "provider" ? "Work overview" : "Booking activity"}</h2></div><button className="se-select-button">Last 7 days <ChevronDown size={14} /></button></div>
                  <div className="se-chart-summary"><strong>{role === "admin" ? "1,284" : role === "provider" ? "86" : "12"} <small>{role === "admin" ? "total bookings" : role === "provider" ? "jobs completed" : "bookings made"}</small></strong><span className="se-positive"><TrendingUp size={14} /> 18.6%</span></div>
                  <div className="se-bars" aria-label="Weekly activity chart">{[38, 58, 46, 75, 55, 88, 68, 96, 63, 82, 72, 100].map((height, i) => <div className="se-bar-wrap" key={i}><span className="se-bar" style={{ height: `${height}%`, animationDelay: `${i * 55}ms` }} /><small>{["M","T","W","T","F","S","S","M","T","W","T","F"][i]}</small></div>)}</div>
                </div>
                <div className="se-panel se-quick-panel">
                  <div className="se-panel-heading"><div><span className="se-overline">QUICK ACCESS</span><h2>Shortcuts</h2></div><MoreHorizontal size={19} /></div>
                  {(role === "customer" ? [["Find a service", Search, "Find trusted local help"], ["My bookings", CalendarDays, "Track your appointments"], ["Write a review", Star, "Share your experience"]] : role === "provider" ? [["Booking requests", ClipboardList, "Review new requests"], ["Manage services", Wrench, "Update your offerings"], ["Availability", CalendarDays, "Set your working hours"]] : [["Review providers", BadgeCheck, "2 approvals waiting"], ["Manage users", Users, "View platform members"], ["Complaints", MessageSquare, "3 need attention"]]).map(([label, Icon, desc]) => <button className="se-shortcut" key={label} onClick={() => setActive(label === "Find a service" ? "Find Services" : label === "My bookings" ? "My Bookings" : label === "Review providers" ? "Providers" : label)}><span><Icon size={17} /></span><div><b>{label}</b><small>{desc}</small></div><ArrowUpRight size={15} /></button>)}
                </div>
              </section>

              <section className="se-panel se-table-panel">
                <div className="se-panel-heading"><div><span className="se-overline">RECENT ACTIVITY</span><h2>{role === "provider" ? "Recent booking requests" : "Recent bookings"}</h2></div><button className="se-text-button" onClick={() => setActive(role === "admin" ? "Bookings" : role === "provider" ? "Booking Requests" : "My Bookings")}>View all <ArrowRight size={14} /></button></div>
                <BookingTable bookings={bookings.slice(0, 4)} role={role} onUpdate={updateBooking} />
              </section>
            </>
          )}

          {active.toLowerCase().includes("booking") && (
            <section className="se-panel se-table-panel">
              <div className="se-panel-heading"><div><span className="se-overline">SERVICE MANAGEMENT</span><h2>{active}</h2></div><div className="se-filter-row"><select value={filter} onChange={(e) => setFilter(e.target.value)}><option>All</option>{["Requested","Accepted","In Progress","Completed","Rejected","Cancelled"].map((s) => <option key={s}>{s}</option>)}</select><Filter size={15} /></div></div>
              <BookingTable bookings={visibleBookings} role={role} onUpdate={updateBooking} />
            </section>
          )}

          {active === "Find Services" && <section className="se-discover-grid">{serviceItems.map((item) => <article className="se-service-tile" key={item.name}><span className="se-service-icon"><item.icon size={22} /></span><span className="se-overline">{item.category}</span><h3>{item.name}</h3><p>Trusted professionals available in your area.</p><div><b>{item.price}</b><button onClick={() => { setSelectedService(item.name); setModal("booking"); }}>Book service <ArrowUpRight size={14} /></button></div></article>)}</section>}

          {active === "My Services" && <section className="se-panel se-table-panel"><div className="se-panel-heading"><div><span className="se-overline">YOUR OFFERINGS</span><h2>Manage services</h2></div><button className="se-primary-button small" onClick={() => notify("Add service form is ready for backend integration.")}><Plus size={15} /> Add service</button></div><div className="se-service-list">{serviceItems.map((item) => <div className="se-service-row" key={item.name}><span className="se-service-icon"><item.icon size={19} /></span><div><b>{item.name}</b><small>{item.category} · {item.bookings} bookings</small></div><strong>{item.price}</strong><StatusPill status={item.state} /><button className="se-icon-button" onClick={() => notify(`${item.name} settings opened.`)}><MoreHorizontal size={18} /></button></div>)}</div></section>}

          {active === "Providers" && <section className="se-panel se-table-panel"><div className="se-panel-heading"><div><span className="se-overline">NETWORK MANAGEMENT</span><h2>Provider applications</h2></div><span className="se-pending-count">2 awaiting review</span></div><div className="se-provider-list">{providers.map((p) => <div className="se-provider-row" key={p.name}><span className="se-person-avatar">{p.initials}</span><div className="se-provider-info"><b>{p.name}</b><small>{p.service} · {p.area}</small></div><span className="se-provider-rating"><Star size={13} fill="currentColor" /> {p.rating}</span><StatusPill status={p.status} /><div className="se-row-actions">{p.status === "Pending" ? <><button className="se-approve" onClick={() => approveProvider(p.name, "Approved")}><Check size={14} /> Approve</button><button className="se-reject" onClick={() => approveProvider(p.name, "Rejected")}><X size={14} /></button></> : <button className="se-icon-button" onClick={() => notify(`${p.name} profile opened.`)}><Eye size={17} /></button>}</div></div>)}</div></section>}

          {active === "Availability" && <section className="se-panel se-availability"><div className="se-panel-heading"><div><span className="se-overline">SCHEDULE</span><h2>Your availability</h2></div><button className="se-primary-button small" onClick={() => notify("Availability saved in this demo.")}><Check size={15} /> Save changes</button></div><p className="se-muted-copy">Choose the days and time windows when customers can request your services.</p>{["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map((day, i) => <div className="se-day-row" key={day}><b>{day}</b><label><input type="checkbox" defaultChecked={i < 6} /> Available</label><select defaultValue={i === 5 ? "10:00 AM – 2:00 PM" : "9:00 AM – 6:00 PM"}><option>9:00 AM – 6:00 PM</option><option>10:00 AM – 2:00 PM</option><option>12:00 PM – 8:00 PM</option></select></div>)}</section>}

          {active === "Categories" && <section className="se-panel se-table-panel"><div className="se-panel-heading"><div><span className="se-overline">SERVICE CATALOGUE</span><h2>Service categories</h2></div><button className="se-primary-button small" onClick={() => notify("Category creation can be connected to the API.")}><Plus size={15} /> Add category</button></div><div className="se-category-grid">{["Cleaning","Electrical","Plumbing","Painting","Appliance repair","Moving help"].map((name, i) => <div className="se-category-card" key={name}><span>{["✦","ϟ","◉","▧","⌁","↗"][i]}</span><b>{name}</b><small>{[18,12,15,9,11,7][i]} providers</small></div>)}</div></section>}

          {["Customers","Reports","Earnings","Favourites","Messages","My Reviews","Reviews","Profile","Complaints","Settings"].includes(active) && <section className="se-panel se-placeholder-panel"><span className="se-placeholder-icon"><FileText size={25} /></span><span className="se-overline">{info.label.toUpperCase()} WORKSPACE</span><h2>{active}</h2><p>This section is ready for its next feature and backend connection. The current interface uses sample data for demonstration.</p><button className="se-primary-button" onClick={() => setActive("Overview")}>Back to overview <ArrowRight size={15} /></button></section>}
        </div>

        <footer className="se-dashboard-footer"><span>© 2026 ServeEase</span><span>Made for better everydays <span className="se-footer-star">✦</span></span><a href="/">Visit website <ArrowUpRight size={13} /></a></footer>
      </main>

      <AnimatePresence>
        {modal === "booking" && <motion.div className="se-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModal("")}><motion.form className="se-booking-modal" initial={{ opacity: 0, y: 25, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} onSubmit={createBooking} onClick={(e) => e.stopPropagation()}><button type="button" className="se-modal-close" onClick={() => setModal("")}><X size={18} /></button><span className="se-overline">A BETTER EVERYDAY STARTS HERE</span><h2>Book a service</h2><p>Choose a service and a time that works for you.</p><label>Service<select value={selectedService} onChange={(e) => setSelectedService(e.target.value)}>{serviceItems.map((s) => <option key={s.name}>{s.name}</option>)}</select></label><label>Preferred date<input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} /></label><label>Appointment slot<select value={selectedSlot} onChange={(e) => setSelectedSlot(e.target.value)}>{["9:00 AM","10:00 AM","11:00 AM","2:00 PM","4:00 PM"].map((s) => <option key={s}>{s}</option>)}</select></label><button className="se-primary-button full" type="submit">Submit booking request <ArrowRight size={16} /></button><small>Demo only · No real appointment is created.</small></motion.form></motion.div>}
      </AnimatePresence>

      <AnimatePresence>{toast && <motion.div className="se-toast" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}><CheckCircle2 size={17} />{toast}</motion.div>}</AnimatePresence>
    </div>
  );
}

function BookingTable({ bookings, role, onUpdate }) {
  return <div className="se-table-scroll"><table className="se-booking-table"><thead><tr><th>BOOKING</th><th>SERVICE</th>{role !== "customer" && <th>CUSTOMER</th>}<th>DATE & TIME</th><th>AMOUNT</th><th>STATUS</th>{role !== "customer" && <th>ACTION</th>}</tr></thead><tbody>{bookings.length ? bookings.map((b) => <tr key={b.id}><td><b className="se-booking-id">{b.id}</b></td><td>{b.service}</td>{role !== "customer" && <td><span className="se-customer-cell"><i>{b.initials}</i>{b.customer}</span></td>}<td>{b.date}</td><td>{b.amount}</td><td><StatusPill status={b.status} /></td>{role !== "customer" && <td><div className="se-inline-actions">{b.status === "Requested" ? <><button onClick={() => onUpdate(b.id, "Accepted")} title="Accept"><Check size={14} /></button><button onClick={() => onUpdate(b.id, "Rejected")} title="Reject"><X size={14} /></button></> : b.status === "Accepted" ? <button onClick={() => onUpdate(b.id, "In Progress")} title="Start job"><ArrowUpRight size={14} /></button> : b.status === "In Progress" ? <button onClick={() => onUpdate(b.id, "Completed")} title="Complete"><CheckCircle2 size={14} /></button> : <button onClick={() => onUpdate(b.id, "Accepted")} title="Reopen demo"><MoreHorizontal size={14} /></button>}</div></td>}</tr>) : <tr><td colSpan="7" className="se-empty">No bookings match your search.</td></tr>}</tbody></table></div>;
}

export default Dashboard;
