
import { useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { Search, Star, MapPin, ArrowRight, CalendarDays, Clock, CheckCircle2, UserRound, Heart, Filter, Plus } from "lucide-react";
import { providers, categories } from "../../data/providers";
import { useApp } from "../../context/AppContext";
import ProviderCard from "../../components/common/ProviderCard";

function PageHeading({ eyebrow, title, description }) {
  return <div className="page-heading"><span className="section-topline">{eyebrow}</span><h1>{title}</h1><p className="muted">{description}</p></div>;
}

export function CustomerDashboard() {
  const { user, bookings } = useApp();
  const mine = bookings.filter(b => b.customer === (user?.name || "Demo Customer") || user?.role === "customer");
  const next = mine.find(b => ["Requested", "Accepted", "In Progress"].includes(b.status));

  return <>
    <PageHeading eyebrow="YOUR SPACE" title={`Good day, ${user?.name || "there"}.`} description="Here's what's happening with your services." />
    <div className="welcome-banner panel">
      <div><span className="section-topline">MAKE LIFE EASIER</span><h2>What can we help you with today?</h2><p>Find a trusted professional for your next task.</p><Link to="/customer/discover" className="btn btn-primary">Explore services <ArrowRight size={17} /></Link></div>
      <div className="welcome-art">✦</div>
    </div>
    <div className="stats-grid">
      <Stat label="Total bookings" value={mine.length} icon={<CalendarDays />} />
      <Stat label="In progress" value={mine.filter(b => b.status === "In Progress").length} icon={<Clock />} />
      <Stat label="Completed" value={mine.filter(b => b.status === "Completed").length} icon={<CheckCircle2 />} />
    </div>
    <div className="content-heading"><h2>Upcoming booking</h2><Link to="/customer/bookings">View all →</Link></div>
    {next ? <BookingCard booking={next} /> : <EmptyState text="No upcoming bookings yet. Explore services to get started." />}
    <div className="content-heading"><h2>Popular services</h2><Link to="/customer/discover">Explore all →</Link></div>
    <div className="quick-category-grid">{categories.slice(0, 4).map(c => <Link key={c.id} to={`/customer/discover?category=${c.id}`} className="quick-category panel"><span>{c.name}</span><ArrowRight size={17} /></Link>)}</div>
  </>;
}

function Stat({ label, value, icon }) {
  return <motion.div className="stat-card panel" whileHover={{ y: -4 }}><span>{icon}</span><div><strong>{value}</strong><small>{label}</small></div></motion.div>;
}

export function DiscoverServices() {
  const [params] = useSearchParams();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(params.get("category") || "all");
  const [sort, setSort] = useState("recommended");

  const filtered = useMemo(() => {
    let list = providers.filter(p =>
      (category === "all" || p.category === category) &&
      `${p.name} ${p.title} ${p.location} ${p.category}`.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === "rating") list.sort((a,b) => b.rating - a.rating);
    if (sort === "price") list.sort((a,b) => a.price - b.price);
    return list;
  }, [query, category, sort]);

  return <>
    <PageHeading eyebrow="DISCOVER LOCAL EXPERTS" title="Find your perfect professional." description="Compare trusted local providers and choose the right fit for your needs." />
    <div className="discovery-toolbar panel">
      <div className="search-box"><Search size={19} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search service, provider or location..." /></div>
      <select value={sort} onChange={e => setSort(e.target.value)}><option value="recommended">Recommended</option><option value="rating">Highest rated</option><option value="price">Lowest price</option></select>
    </div>
    <div className="filter-chips"><button className={category === "all" ? "active" : ""} onClick={() => setCategory("all")}>All services</button>{categories.map(c => <button className={category === c.id ? "active" : ""} key={c.id} onClick={() => setCategory(c.id)}>{c.name}</button>)}</div>
    <div className="results-heading"><strong>{filtered.length} professionals found</strong><span className="muted"><Filter size={15} /> Compare and choose</span></div>
    {filtered.length ? <div className="provider-grid">{filtered.map(p => <ProviderCard key={p.id} provider={p} />)}</div> : <EmptyState text="No professionals match your search. Try another keyword or category." />}
  </>;
}

export function ProviderDetails() {
  const { id } = useParams();
  const { addBooking } = useApp();
  const provider = providers.find(p => p.id === id);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00 AM");
  const [description, setDescription] = useState("");
  const [success, setSuccess] = useState(false);

  if (!provider) return <EmptyState text="Provider not found." />;

  const book = (e) => {
    e.preventDefault();
    if (!date) return;
    addBooking({
      customer: "Demo Customer",
      providerId: provider.id,
      provider: provider.name,
      service: categories.find(c => c.id === provider.category)?.name || provider.category,
      date, time, price: provider.price, description
    });
    setSuccess(true);
  };

  return <>
    <PageHeading eyebrow="PROFESSIONAL PROFILE" title={provider.name} description={provider.title} />
    <div className="profile-detail-grid">
      <div className="provider-profile panel">
        <img src={provider.image} alt={provider.name} className="profile-cover" />
        <div className="profile-body">
          <div className="profile-name-row"><div><h2>{provider.name}</h2><p className="muted">{provider.title}</p></div><span className="rating"><Star fill="currentColor" size={16} /> {provider.rating} ({provider.reviews})</span></div>
          <p>{provider.about}</p>
          <div className="provider-meta profile-meta"><span><MapPin size={16} />{provider.location}</span><span><Clock size={16} />{provider.experience} experience</span></div>
          <h3>Skills and services</h3>
          <div className="skill-list">{provider.skills.map(s => <span key={s}>{s}</span>)}</div>
          <h3>About the professional</h3>
          <p className="muted">This demo profile uses sample provider information. Actual verification and reviews will be connected to the backend.</p>
        </div>
      </div>

      <form className="booking-panel panel" onSubmit={book}>
        <span className="section-topline">BOOK THIS PROFESSIONAL</span>
        <div className="booking-price">₹{provider.price}<small> / starting price</small></div>
        <p className="muted">Choose your preferred appointment.</p>
        {success ? <div className="success-state"><CheckCircle2 size={40} /><h3>Request submitted!</h3><p>Your demo booking has been added to My Bookings.</p><Link to="/customer/bookings" className="btn btn-primary">View booking</Link></div> : <>
          <label>Appointment date<input type="date" min={new Date().toISOString().slice(0,10)} value={date} onChange={e => setDate(e.target.value)} required /></label>
          <label>Available time<select value={time} onChange={e => setTime(e.target.value)}><option>10:00 AM</option><option>12:00 PM</option><option>02:00 PM</option><option>04:00 PM</option></select></label>
          <label>Describe your requirement<textarea rows="3" value={description} onChange={e => setDescription(e.target.value)} placeholder="Tell the provider what you need..." /></label>
          <button className="btn btn-primary full-button">Request booking <ArrowRight size={17} /></button>
        </>}
        <small className="muted">Payment after service. This is a demo booking flow.</small>
      </form>
    </div>
  </>;
}

export function MyBookings() {
  const { bookings, user } = useApp();
  const mine = bookings.filter(b => b.customer === (user?.name || "Demo Customer") || user?.role === "customer");
  return <>
    <PageHeading eyebrow="YOUR APPOINTMENTS" title="My bookings." description="Keep track of your service requests and appointments." />
    <div className="booking-list">{mine.map(b => <BookingCard key={b.id} booking={b} />)}</div>
    {!mine.length && <EmptyState text="You haven't booked a service yet." />}
  </>;
}

export function CustomerProfile() {
  const { user } = useApp();
  return <>
    <PageHeading eyebrow="YOUR ACCOUNT" title="Your profile." description="Your account information." />
    <div className="profile-settings panel"><div className="large-avatar">{(user?.name || "C")[0].toUpperCase()}</div><h2>{user?.name || "Demo Customer"}</h2><p className="muted">{user?.email || "customer@serveease.demo"}</p><span className="role-pill">Customer account</span><p className="muted">Profile editing and secure account settings will be connected to the backend.</p></div>
  </>;
}

export function Favourites() {
  return <><PageHeading eyebrow="SAVED PROFESSIONALS" title="Your favourites." description="Keep your preferred professionals close." /><EmptyState text="You haven't saved any professionals yet. Browse providers to discover your favourites." /></>;
}

function BookingCard({ booking }) {
  const statusClass = booking.status.toLowerCase().replaceAll(" ", "-");
  return <div className="booking-card panel"><div className="booking-card-main"><span className="booking-service-icon"><CalendarDays /></span><div><strong>{booking.service}</strong><p className="muted">{booking.provider} · {booking.date} · {booking.time}</p><small className="muted">{booking.id}</small></div></div><div className="booking-card-side"><span className={`status-pill status-${statusClass}`}>{booking.status}</span><strong>₹{booking.price}</strong></div></div>;
}

function EmptyState({ text }) {
  return <div className="empty-state panel"><CalendarDays size={30} /><p>{text}</p><Link to="/customer/discover" className="btn btn-primary">Explore services</Link></div>;
}
