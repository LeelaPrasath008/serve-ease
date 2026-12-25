
import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { providers } from "../../data/providers";
import { Check, X, Users, CalendarDays, ShieldCheck, AlertCircle } from "lucide-react";

function Heading({title,description}) {
  return <div className="page-heading"><span className="section-topline">SERVEEASE CONTROL CENTER</span><h1>{title}</h1><p className="muted">{description}</p></div>;
}

function Stat({label,value,icon}) {
  return <div className="stat-card panel"><span>{icon}</span><div><strong>{value}</strong><small>{label}</small></div></div>;
}

export function AdminDashboard() {
  const {bookings}=useApp();
  return <>
    <Heading title="Platform overview." description="Monitor activity and keep ServeEase running smoothly."/>
    <div className="stats-grid">
      <Stat label="Registered providers" value={providers.length} icon={<ShieldCheck/>}/>
      <Stat label="Total bookings" value={bookings.length} icon={<CalendarDays/>}/>
      <Stat label="Customers" value="128" icon={<Users/>}/>
      <Stat label="Pending requests" value={bookings.filter(b=>b.status==="Requested").length} icon={<AlertCircle/>}/>
    </div>
    <div className="admin-overview-grid">
      <div className="panel overview-panel"><h2>Booking activity</h2><div className="simple-bars">{[35,58,43,76,62,88,70].map((v,i)=><div key={i}><span style={{height:`${v}%`}}/><small>{["M","T","W","T","F","S","S"][i]}</small></div>)}</div><p className="muted">Illustrative demo activity — not live analytics.</p></div>
      <div className="panel overview-panel"><h2>Booking status</h2>{["Requested","Accepted","In Progress","Completed","Rejected"].map(status=><div className="status-summary" key={status}><span>{status}</span><strong>{bookings.filter(b=>b.status===status).length}</strong></div>)}</div>
    </div>
  </>;
}

export function ManageProviders() {
  const [approved,setApproved]=useState({});
  return <>
    <Heading title="Provider management." description="Review provider accounts and manage approval status."/>
    <div className="management-list">{providers.map(p=><div className="management-row panel" key={p.id}><div className="admin-person"><img src={p.image} alt=""/><div><strong>{p.name}</strong><p className="muted">{p.title} · {p.location}</p></div></div><span className={`status-pill ${approved[p.id]?"status-completed":"status-requested"}`}>{approved[p.id]?"Approved":"Pending review"}</span><div className="row-actions"><button className="action-accept" onClick={()=>setApproved(old=>({...old,[p.id]:true}))}><Check size={15}/> Approve</button><button className="action-reject" onClick={()=>setApproved(old=>({...old,[p.id]:false}))}><X size={15}/> Reset</button></div></div>)}</div>
  </>;
}

export function ManageCustomers() {
  return <><Heading title="Customer directory." description="Sample customer accounts for the administration demo."/><div className="management-list">{["Karthik S","Divya R","Praveen Kumar","Meena S","Arun V"].map((name,i)=><div className="management-row panel" key={name}><div className="admin-person"><div className="avatar">{name[0]}</div><div><strong>{name}</strong><p className="muted">{name.toLowerCase().replace(" ",".")}@example.com</p></div></div><span className="role-pill">Customer</span><span className="status-pill status-completed">Active</span></div>)}</div></>;
}

export function ManageBookings() {
  const {bookings,updateBooking}=useApp();
  return <><Heading title="All bookings." description="Monitor booking activity and manage status."/><div className="booking-list">{bookings.map(b=><div className="booking-card panel" key={b.id}><div className="booking-card-main"><span className="booking-service-icon"><CalendarDays/></span><div><strong>{b.service}</strong><p className="muted">{b.customer} · {b.provider} · {b.date}</p><small>{b.id}</small></div></div><div className="booking-card-side"><span className={`status-pill status-${b.status.toLowerCase().replaceAll(" ","-")}`}>{b.status}</span><select value={b.status} onChange={e=>updateBooking(b.id,e.target.value)}><option>Requested</option><option>Accepted</option><option>In Progress</option><option>Completed</option><option>Rejected</option><option>Cancelled</option></select></div></div>)}</div></>;
}

export function ManageComplaints() {
  const [complaints,setComplaints]=useState([{id:1,subject:"Service delay",customer:"Demo Customer",status:"Open"},{id:2,subject:"Booking clarification",customer:"Sample Customer",status:"Open"}]);
  return <><Heading title="Complaints and support." description="Track and resolve customer concerns."/><div className="management-list">{complaints.map(c=><div className="management-row panel" key={c.id}><div><strong>{c.subject}</strong><p className="muted">Submitted by {c.customer}</p></div><span className={`status-pill ${c.status==="Resolved"?"status-completed":"status-requested"}`}>{c.status}</span><button className="action-accept" onClick={()=>setComplaints(old=>old.map(x=>x.id===c.id?{...x,status:"Resolved"}:x))}>Mark resolved</button></div>)}</div></>;
}
