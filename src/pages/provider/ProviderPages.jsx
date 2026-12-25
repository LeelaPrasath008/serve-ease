
import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, X, Clock, CalendarDays, BriefcaseBusiness, Plus, Star, TrendingUp } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { providers } from "../../data/providers";

function Heading({ title, description }) {
  return <div className="page-heading"><span className="section-topline">PROVIDER WORKSPACE</span><h1>{title}</h1><p className="muted">{description}</p></div>;
}

export function ProviderDashboard() {
  const { bookings, user } = useApp();
  const mine = bookings.filter(b => b.providerId === "p1" || b.provider === (user?.name || "Arun Kumar"));
  return <>
    <Heading title={`Welcome, ${user?.name || "Arun"}.`} description="Your business at a glance. Keep your services moving." />
    <div className="welcome-banner panel"><div><span className="section-topline">YOUR PROFESSIONAL SPACE</span><h2>Deliver great work. Build lasting trust.</h2><p>Manage requests, appointments and your service profile.</p><Link to="/provider/requests" className="btn btn-primary">View requests →</Link></div><div className="welcome-art">✦</div></div>
    <div className="stats-grid">
      <Stat label="Total requests" value={mine.length} icon={<CalendarDays />} />
      <Stat label="Pending requests" value={mine.filter(b => b.status === "Requested").length} icon={<Clock />} />
      <Stat label="Completed jobs" value={mine.filter(b => b.status === "Completed").length} icon={<Check />} />
      <Stat label="Estimated earnings" value={`₹${mine.filter(b => b.status === "Completed").reduce((a,b) => a + b.price,0)}`} icon={<TrendingUp />} />
    </div>
    <div className="content-heading"><h2>Recent booking requests</h2><Link to="/provider/requests">Manage requests →</Link></div>
    <div className="booking-list">{mine.slice(0,4).map(b => <BookingRow key={b.id} booking={b} />)}</div>
  </>;
}

function Stat({ label, value, icon }) {
  return <div className="stat-card panel"><span>{icon}</span><div><strong>{value}</strong><small>{label}</small></div></div>;
}

export function BookingRequests() {
  const { bookings, updateBooking } = useApp();
  const mine = bookings.filter(b => b.providerId === "p1" || b.provider === "Arun Kumar");
  return <>
    <Heading title="Booking requests." description="Review customer requests and update job progress." />
    <div className="booking-list">{mine.map(b => <BookingRow key={b.id} booking={b} actions updateBooking={updateBooking} />)}</div>
    {!mine.length && <div className="empty-state panel">No booking requests yet.</div>}
  </>;
}

function BookingRow({ booking, actions = false, updateBooking }) {
  return <div className="booking-card panel"><div className="booking-card-main"><span className="booking-service-icon"><BriefcaseBusiness /></span><div><strong>{booking.service}</strong><p className="muted">{booking.customer} · {booking.date} · {booking.time}</p><small>{booking.description}</small></div></div><div className="booking-card-side"><span className={`status-pill status-${booking.status.toLowerCase().replaceAll(" ","-")}`}>{booking.status}</span><strong>₹{booking.price}</strong>{actions && <div className="row-actions">{booking.status === "Requested" && <><button className="action-accept" onClick={() => updateBooking(booking.id,"Accepted")}><Check size={15} /> Accept</button><button className="action-reject" onClick={() => updateBooking(booking.id,"Rejected")}><X size={15} /> Reject</button></>}{booking.status === "Accepted" && <button className="action-accept" onClick={() => updateBooking(booking.id,"In Progress")}>Start job</button>}{booking.status === "In Progress" && <button className="action-accept" onClick={() => updateBooking(booking.id,"Completed")}>Complete job</button>}</div>}</div></div>;
}

export function ManageServices() {
  const [services, setServices] = useState(providers[0].skills.map((s,i) => ({ id:i, name:s, price:499 + i * 100 })));
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const add = (e) => { e.preventDefault(); if (!name.trim() || Number(price) <= 0) return; setServices(old => [...old,{id:Date.now(),name,price:Number(price)}]); setName(""); setPrice(""); };
  return <>
    <Heading title="Manage your services." description="Keep your offerings and starting prices up to date." />
    <form className="inline-add-form panel" onSubmit={add}><input placeholder="Service name" value={name} onChange={e=>setName(e.target.value)} required /><input type="number" min="1" placeholder="Price ₹" value={price} onChange={e=>setPrice(e.target.value)} required /><button className="btn btn-primary"><Plus size={17}/> Add service</button></form>
    <div className="management-list">{services.map(s=><div className="management-row panel" key={s.id}><div><strong>{s.name}</strong><p className="muted">Service offering</p></div><strong>₹{s.price}</strong><button className="action-reject" onClick={()=>setServices(old=>old.filter(x=>x.id!==s.id))}>Remove</button></div>)}</div>
  </>;
}

export function Availability() {
  const [slots,setSlots] = useState(["10:00 AM","12:00 PM","02:00 PM","04:00 PM"]);
  const [newSlot,setNewSlot] = useState("05:00 PM");
  return <>
    <Heading title="Your availability." description="Manage the appointment times customers can request." />
    <div className="availability-panel panel"><h2>Available time slots</h2><p className="muted">Demo weekly availability. Backend calendar integration will be added later.</p><div className="slot-grid">{slots.map(s=><button key={s} className="slot-chip" onClick={()=>setSlots(old=>old.filter(x=>x!==s))}>{s} <X size={14}/></button>)}</div><div className="inline-add-form"><select value={newSlot} onChange={e=>setNewSlot(e.target.value)}><option>05:00 PM</option><option>06:00 PM</option><option>09:00 AM</option><option>03:00 PM</option></select><button className="btn btn-primary" onClick={()=>setSlots(old=>old.includes(newSlot)?old:[...old,newSlot])}>Add slot</button></div></div>
  </>;
}

export function ProviderProfile() {
  const {user}=useApp();
  return <><Heading title="Your professional profile." description="How customers see your service profile."/><div className="profile-settings panel"><div className="large-avatar">{(user?.name || "A")[0].toUpperCase()}</div><h2>{user?.name || "Demo Provider"}</h2><p className="muted">{user?.email || "provider@serveease.demo"}</p><span className="role-pill">Service provider</span><p className="muted">Profile verification and profile editing will be connected to the backend.</p></div></>;
}
