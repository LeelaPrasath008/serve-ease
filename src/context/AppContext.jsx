import { createContext, useContext, useEffect, useState } from "react";
import { providers as seedProviders } from "../data/providers";
import { initialBookings } from "../data/demoBookings";

const AppContext = createContext(null);

const STORAGE_KEYS = {
  user: "serveease_user_v4",
  users: "serveease_users_v4",
  services: "serveease_services_v4",
  bookings: "serveease_bookings_v4",
  reviews: "serveease_reviews_v4",
  favourites: "serveease_favourites_v4",
  notifications: "serveease_notifications_v4",
  availability: "serveease_availability_v4",
  recentSearches: "serveease_searches_v4",
  adminLogs: "serveease_admin_logs_v4",
  idCounters: "serveease_id_counters_v4",
  reports: "serveease_reports_v4"
};

const YEAR = new Date().getFullYear();

function formatDigitalId(prefix, seq) {
  return `SE-${prefix}-${YEAR}-${String(seq).padStart(4, "0")}`;
}

const defaultIdCounters = {
  CUS: 3,
  PRV: 3,
  ADM: 1
};

const defaultUsers = [
  {
    id: "cust-demo-1",
    digitalId: `SE-CUS-${YEAR}-0001`,
    name: "Demo Customer",
    email: "customer@serveease.demo",
    role: "customer",
    phone: "+91 98401 11223",
    location: "Anna Nagar, Chennai",
    bio: "Looking for reliable home maintenance professionals.",
    avatar: "",
    status: "Active",
    notifPrefs: { bookingUpdates: true, promoAlerts: false, reviewReminders: true },
    joinedAt: "2026-10-12"
  },
  {
    id: "prov-demo-1",
    providerId: "p1",
    digitalId: `SE-PRV-${YEAR}-0001`,
    verifiedProviderId: `SE-PRV-${YEAR}-0001`,
    verificationStatus: "Verified",
    verificationDate: "2026-11-10",
    verifiedBy: "ServeEase Admin",
    verificationReason: "",
    verificationEvidence: "Trade License & Demo Address Proof submitted",
    verificationDocuments: [
      { id: "doc-1", type: "Government ID (Demo)", fileName: "arun_id_proof_demo.pdf", refNumber: "ID-TN-88421", uploadedAt: "2026-11-08" },
      { id: "doc-2", type: "Trade / Skill License", fileName: "plumbing_trade_cert.pdf", refNumber: "TRD-2026-441", uploadedAt: "2026-11-08" },
      { id: "doc-3", type: "Address Proof", fileName: "anna_nagar_utility_bill.pdf", refNumber: "ADR-CHN-109", uploadedAt: "2026-11-08" }
    ],
    name: "Arun Kumar",
    email: "provider@serveease.demo",
    role: "provider",
    businessName: "Arun Plumbing & Home Solutions",
    title: "Professional Plumber",
    category: "plumbing",
    phone: "+91 98402 44556",
    location: "Anna Nagar, Chennai",
    experience: "8 years",
    workingHours: "Mon–Sat, 9:00 AM – 6:00 PM",
    bio: "Experienced plumbing professional specialising in home repairs, leak detection and bathroom installations.",
    skills: ["Pipe repair", "Leak detection", "Bathroom fittings"],
    portfolioImages: [
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700",
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=700"
    ],
    avatar: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300",
    status: "Active",
    joinedAt: "2026-09-04"
  },
  {
    id: "prov-demo-2",
    providerId: "p3",
    digitalId: `SE-PRV-${YEAR}-0002`,
    verifiedProviderId: `SE-PRV-${YEAR}-0002`,
    verificationStatus: "Verified",
    verificationDate: "2026-11-18",
    verifiedBy: "ServeEase Admin",
    verificationReason: "",
    verificationEvidence: "Licensed Electrician Certificate (Demo)",
    verificationDocuments: [
      { id: "doc-4", type: "Government ID (Demo)", fileName: "vijay_id_demo.pdf", refNumber: "ID-TN-55319", uploadedAt: "2026-11-16" },
      { id: "doc-5", type: "Electrical Wireman License", fileName: "tn_electrical_license.pdf", refNumber: "ELC-2026-889", uploadedAt: "2026-11-16" }
    ],
    name: "Vijay Electricals",
    email: "vijay@serveease.demo",
    role: "provider",
    businessName: "Vijay Electrical Works",
    title: "Licensed Electrician",
    category: "electrical",
    phone: "+91 98405 22334",
    location: "Velachery, Chennai",
    experience: "10 years",
    workingHours: "Mon–Sat, 8:30 AM – 7:00 PM",
    bio: "Electrical installation, troubleshooting and home wiring specialist.",
    skills: ["Wiring", "Fan installation", "Electrical repair"],
    portfolioImages: [
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=700"
    ],
    avatar: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=300",
    status: "Active",
    joinedAt: "2026-09-14"
  },
  {
    id: "prov-demo-3",
    providerId: "p4",
    digitalId: `SE-PRV-${YEAR}-0003`,
    verifiedProviderId: `SE-PRV-${YEAR}-0003`,
    verificationStatus: "Verified",
    verificationDate: "2026-11-22",
    verifiedBy: "ServeEase Admin",
    verificationReason: "",
    verificationEvidence: "Business Registration Proof (Demo)",
    verificationDocuments: [
      { id: "doc-6", type: "Government ID (Demo)", fileName: "priya_id_demo.pdf", refNumber: "ID-TN-77210", uploadedAt: "2026-11-20" },
      { id: "doc-7", type: "Business Registration", fileName: "priya_homecare_udyam.pdf", refNumber: "UDY-TN-00921", uploadedAt: "2026-11-20" }
    ],
    name: "Priya Home Care",
    email: "priya@serveease.demo",
    role: "provider",
    businessName: "Priya Sparkle Home Care",
    title: "Cleaning Professional",
    category: "cleaning",
    phone: "+91 98408 66778",
    location: "Adyar, Chennai",
    experience: "7 years",
    workingHours: "Mon–Sun, 8:00 AM – 6:00 PM",
    bio: "Dedicated home cleaning professional offering deep cleaning and regular maintenance.",
    skills: ["Deep cleaning", "Kitchen cleaning", "Bathroom cleaning"],
    portfolioImages: [
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700"
    ],
    avatar: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300",
    status: "Active",
    joinedAt: "2026-10-01"
  },
  {
    id: "prov-demo-4",
    providerId: "p5",
    digitalId: "",
    verifiedProviderId: "",
    verificationStatus: "Pending Verification",
    verificationDate: "",
    verifiedBy: "",
    verificationReason: "",
    verificationEvidence: "Portfolio samples & trade reference submitted (Demo)",
    verificationDocuments: [
      { id: "doc-8", type: "Government ID (Demo)", fileName: "manoj_id_proof.pdf", refNumber: "ID-TN-66104", uploadedAt: "2026-12-22" },
      { id: "doc-9", type: "Trade / Skill Certificate", fileName: "interior_painting_cert.pdf", refNumber: "PNT-2026-312", uploadedAt: "2026-12-22" },
      { id: "doc-10", type: "Address Proof", fileName: "porur_shop_address.pdf", refNumber: "ADR-CHN-882", uploadedAt: "2026-12-22" }
    ],
    name: "Manoj Painting Works",
    email: "manoj@serveease.demo",
    role: "provider",
    businessName: "Manoj Interior Finishes",
    title: "Interior Painting Expert",
    category: "painting",
    phone: "+91 98403 99887",
    location: "Porur, Chennai",
    experience: "9 years",
    workingHours: "Mon–Sat, 9:00 AM – 6:00 PM",
    bio: "Professional interior and exterior painting with careful surface preparation.",
    skills: ["Interior painting", "Wall finishing", "Texture painting"],
    portfolioImages: [
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=700"
    ],
    avatar: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300",
    status: "Active",
    joinedAt: "2026-12-10"
  },
  {
    id: "admin-demo-1",
    digitalId: `SE-ADM-${YEAR}-0001`,
    name: "ServeEase Admin",
    email: "admin@serveease.demo",
    role: "admin",
    adminTitle: "Chief Platform Administrator",
    phone: "+91 90000 00001",
    location: "Chennai HQ",
    avatar: "",
    status: "Active",
    joinedAt: "2026-08-01"
  },
  {
    id: "cust-2",
    digitalId: `SE-CUS-${YEAR}-0002`,
    name: "Divya Ramesh",
    email: "divya@example.com",
    role: "customer",
    phone: "+91 98409 33445",
    location: "Adyar, Chennai",
    status: "Active",
    joinedAt: "2026-11-02"
  },
  {
    id: "cust-3",
    digitalId: `SE-CUS-${YEAR}-0003`,
    name: "Karthik Subramanian",
    email: "karthik@example.com",
    role: "customer",
    phone: "+91 98407 77889",
    location: "Velachery, Chennai",
    status: "Active",
    joinedAt: "2026-11-18"
  }
];

const initialServices = [
  ...seedProviders.map((p) => ({
    ...p,
    providerId: p.id,
    providerName: p.name,
    serviceName: p.title,
    approvalStatus: "Approved",
    rejectionReason: "",
    submittedAt: "2026-11-15"
  })),
  {
    id: "p8",
    providerId: "p1",
    providerName: "Arun Kumar",
    name: "Arun Kumar",
    title: "Solar Water Heater Maintenance",
    serviceName: "Solar Water Heater Maintenance",
    category: "plumbing",
    rating: 4.9,
    reviews: 12,
    experience: "8 years",
    price: 899,
    location: "Anna Nagar, Chennai",
    distance: "2.1 km",
    available: true,
    image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=700",
    about: "Complete descaling, pressure testing, and valve replacement for residential solar water heaters.",
    skills: ["Solar heater", "Descaling", "Valve replacement"],
    approvalStatus: "Pending",
    rejectionReason: "",
    submittedAt: "2026-12-24"
  },
  {
    id: "p9",
    providerId: "p3",
    providerName: "Vijay Electricals",
    name: "Vijay Electricals",
    title: "Smart Home Automation Setup",
    serviceName: "Smart Home Automation Setup",
    category: "electrical",
    rating: 4.8,
    reviews: 19,
    experience: "10 years",
    price: 1499,
    location: "Velachery, Chennai",
    distance: "4.2 km",
    available: true,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=700",
    about: "Installation of smart switches, Wi-Fi dimmers, and automated lighting controls.",
    skills: ["Smart switches", "Home automation", "Safety audit"],
    approvalStatus: "Pending",
    rejectionReason: "",
    submittedAt: "2026-12-25"
  }
];

const initialReviews = [
  {
    id: "rev-1",
    bookingId: "SE1003",
    serviceId: "p3",
    providerId: "p3",
    providerName: "Vijay Electricals",
    serviceName: "Electrical",
    customerName: "Demo Customer",
    rating: 5,
    comment: "Punctual, clean wiring work, and tested all fan speeds before leaving.",
    createdAt: "2026-12-21"
  },
  {
    id: "rev-2",
    bookingId: "SE0998",
    serviceId: "p1",
    providerId: "p1",
    providerName: "Arun Kumar",
    serviceName: "Professional Plumber",
    customerName: "Divya Ramesh",
    rating: 5,
    comment: "Fixed our concealed bathroom pipe leak in under an hour. Very professional!",
    createdAt: "2026-12-16"
  }
];

const initialNotifications = [
  {
    id: "n-1",
    role: "customer",
    message: "Your Plumbing booking (SE1001) was accepted by Arun Kumar.",
    time: "2h ago",
    read: false
  },
  {
    id: "n-2",
    role: "provider",
    message: "New booking request received for Home Cleaning (SE1002).",
    time: "4h ago",
    read: false
  },
  {
    id: "n-3",
    role: "admin",
    message: "Manoj Painting Works submitted a Provider Verification request.",
    time: "1h ago",
    read: false
  }
];

const initialAdminLogs = [
  {
    id: "log-1",
    action: "Provider Profile Approved",
    target: "Arun Kumar",
    referenceId: `SE-PRV-${YEAR}-0001`,
    status: "Verified",
    adminName: "ServeEase Admin",
    timestamp: "2026-11-10 10:15 AM"
  },
  {
    id: "log-2",
    action: "Provider Profile Approved",
    target: "Vijay Electricals",
    referenceId: `SE-PRV-${YEAR}-0002`,
    status: "Verified",
    adminName: "ServeEase Admin",
    timestamp: "2026-11-18 02:40 PM"
  },
  {
    id: "log-3",
    action: "Service Approved",
    target: "Cleaning Professional (Priya Home Care)",
    referenceId: "p4",
    status: "Approved",
    adminName: "ServeEase Admin",
    timestamp: "2026-11-22 11:05 AM"
  }
];


const initialReports = [
  {
    id: "REP-1001",
    bookingId: "SE1001",
    customerName: "Demo Customer",
    providerId: "p1",
    providerName: "Arun Kumar",
    category: "Late Arrival / Delay",
    severity: "Medium",
    description: "Provider arrived 45 minutes later than the scheduled 10:00 AM slot without prior notice.",
    status: "Open",
    providerResponse: "",
    adminNote: "",
    createdAt: "2026-12-25"
  }
];

const defaultAvailability = {
  Monday: { enabled: true, start: "09:00", end: "18:00" },
  Tuesday: { enabled: true, start: "09:00", end: "18:00" },
  Wednesday: { enabled: true, start: "09:00", end: "18:00" },
  Thursday: { enabled: true, start: "09:00", end: "18:00" },
  Friday: { enabled: true, start: "09:00", end: "18:00" },
  Saturday: { enabled: true, start: "10:00", end: "16:00" },
  Sunday: { enabled: false, start: "10:00", end: "14:00" }
};

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => loadState(STORAGE_KEYS.user, null));
  const [users, setUsers] = useState(() => loadState(STORAGE_KEYS.users, defaultUsers));
  const [idCounters, setIdCounters] = useState(() => loadState(STORAGE_KEYS.idCounters, defaultIdCounters));
  const [services, setServices] = useState(() => loadState(STORAGE_KEYS.services, initialServices));
  const [bookings, setBookings] = useState(() =>
    loadState(
      STORAGE_KEYS.bookings,
      initialBookings.map((b) => ({
        ...b,
        serviceId: b.providerId,
        location: "Anna Nagar, Chennai",
        reviewed: b.id === "SE1003"
      }))
    )
  );
  const [reviews, setReviews] = useState(() => loadState(STORAGE_KEYS.reviews, initialReviews));
  const [favourites, setFavourites] = useState(() => loadState(STORAGE_KEYS.favourites, ["p1", "p4"]));
  const [notifications, setNotifications] = useState(() => loadState(STORAGE_KEYS.notifications, initialNotifications));
  const [availability, setAvailability] = useState(() => loadState(STORAGE_KEYS.availability, defaultAvailability));
  const [recentSearches, setRecentSearches] = useState(() =>
    loadState(STORAGE_KEYS.recentSearches, ["Plumbing", "Home Cleaning", "Electrical"])
  );
  const [adminLogs, setAdminLogs] = useState(() => loadState(STORAGE_KEYS.adminLogs, initialAdminLogs));
  const [reports, setReports] = useState(() => loadState(STORAGE_KEYS.reports, initialReports));
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (user) { try { localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user)); } catch {} }
    else localStorage.removeItem(STORAGE_KEYS.user);
  }, [user]);

  useEffect(() => { try { localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users)); } catch {} }, [users]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.idCounters, JSON.stringify(idCounters)); }, [idCounters]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.services, JSON.stringify(services)); }, [services]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews)); }, [reviews]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.favourites, JSON.stringify(favourites)); }, [favourites]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.availability, JSON.stringify(availability)); }, [availability]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.recentSearches, JSON.stringify(recentSearches)); }, [recentSearches]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.adminLogs, JSON.stringify(adminLogs)); }, [adminLogs]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(reports)); }, [reports]);

  const showToast = (message, type = "success") => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((curr) => (curr && curr.id === id ? null : curr));
    }, 3200);
  };

  const pushNotification = (role, message) => {
    setNotifications((old) => [
      { id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, role, message, time: "Just now", read: false },
      ...old
    ]);
  };

  const addAdminLog = ({ action, target, referenceId, status }) => {
    const entry = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      action,
      target,
      referenceId: referenceId || "—",
      status,
      adminName: user?.role === "admin" ? user.name : "ServeEase Admin",
      timestamp: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
    };
    setAdminLogs((old) => [entry, ...old]);
  };

  const markAllNotificationsRead = (role) => {
    setNotifications((old) =>
      old.map((n) => (!role || n.role === role ? { ...n, read: true } : n))
    );
  };

  const addRecentSearch = (term) => {
    const clean = term.trim();
    if (!clean || clean.length < 2) return;
    setRecentSearches((old) => [clean, ...old.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6));
  };

  // Generate a guaranteed unique sequential ID for CUS / PRV / ADM
  const generateUniqueDigitalId = (prefix, currentUsers = users) => {
    const existingIds = new Set(
      currentUsers.flatMap((u) => [u.digitalId, u.verifiedProviderId]).filter(Boolean)
    );
    let nextSeq = (idCounters[prefix] || 0) + 1;
    let candidate = formatDigitalId(prefix, nextSeq);
    while (existingIds.has(candidate)) {
      nextSeq += 1;
      candidate = formatDigitalId(prefix, nextSeq);
    }
    setIdCounters((prev) => ({ ...prev, [prefix]: nextSeq }));
    return candidate;
  };

  const login = (data) => {
    const existing = users.find(
      (u) => u.email.toLowerCase() === data.email?.toLowerCase() && u.role === data.role
    );

    if (existing) {
      const merged = { ...existing, ...data, id: existing.id, digitalId: existing.digitalId, verifiedProviderId: existing.verifiedProviderId };
      setUser(merged);
      showToast(`Welcome back, ${merged.name}!`);
      return merged;
    }

    const digitalId =
      data.role === "customer"
        ? generateUniqueDigitalId("CUS")
        : data.role === "admin"
        ? generateUniqueDigitalId("ADM")
        : ""; // Provider ID is ONLY issued after Admin approves profile verification

    const newUser = {
      ...data,
      id: data.id || `user-${Date.now()}`,
      digitalId,
      verifiedProviderId: "",
      verificationStatus: data.role === "provider" ? "Not Submitted" : undefined,
      verificationDate: "",
      verifiedBy: "",
      verificationReason: "",
      verificationEvidence: "",
      phone: data.phone || "+91 98400 00000",
      location: data.location || "Chennai, Tamil Nadu",
      status: "Active",
      joinedAt: new Date().toISOString().slice(0, 10)
    };

    if (newUser.role !== "admin") {
      setUsers((old) => [newUser, ...old]);
    }
    setUser(newUser);
    showToast(`Welcome, ${newUser.name}!`);
    return newUser;
  };

  const logout = () => {
    setUser(null);
    showToast("Signed out successfully.", "info");
  };

  // Never overwrite permanent digitalId or verifiedProviderId when editing profile
  const updateProfile = (updates) => {
    if (!user) return;
    const { digitalId: _d, verifiedProviderId: _v, ...safeUpdates } = updates;
    const updated = { ...user, ...safeUpdates };
    setUser(updated);
    setUsers((old) => old.map((u) => (u.id === updated.id ? { ...u, ...safeUpdates } : u)));
    pushNotification(user.role, "Your digital profile details have been updated.");
    showToast("Profile updated successfully!");
  };

  // Provider submits or resubmits their profile for SVPI verification
  const submitProviderVerification = (evidenceText = "Identity & professional details submitted (Demo)", documents = []) => {
    if (!user || user.role !== "provider") return;
    const updates = {
      verificationStatus: "Pending Verification",
      verificationReason: "",
      verificationEvidence: evidenceText.trim() || "Identity & professional details submitted (Demo)",
      verificationDocuments: documents.length ? documents : (user.verificationDocuments || [])
    };
    const updated = { ...user, ...updates };
    setUser(updated);
    setUsers((old) => old.map((u) => (u.id === updated.id ? { ...u, ...updates } : u)));
    pushNotification("admin", `${user.name} submitted their profile for ServeEase Verified Professional Identity.`);
    pushNotification("provider", "Your verification request has been submitted to Admin.");
    showToast("Verification request submitted!");
  };

  // Admin approves, rejects, or marks a provider's profile as Under Review
  const reviewProviderVerification = (targetUserId, status, rejectionReason = "") => {
    const target = users.find((u) => u.id === targetUserId);
    if (!target) return;

    let assignedId = target.verifiedProviderId || target.digitalId || "";
    let verificationDate = target.verificationDate || "";
    let verifiedBy = target.verifiedBy || "";

    if (status === "Verified") {
      // Generate unique Provider ID ONLY ONCE; never regenerate if already issued
      if (!assignedId) {
        assignedId = generateUniqueDigitalId("PRV", users);
      }
      if (!verificationDate) {
        verificationDate = new Date().toISOString().slice(0, 10);
      }
      verifiedBy = user?.name || "ServeEase Admin";
    }

    const patch = {
      verificationStatus: status,
      verifiedProviderId: status === "Verified" ? assignedId : target.verifiedProviderId || "",
      digitalId: status === "Verified" ? assignedId : target.digitalId || "",
      verificationDate: status === "Verified" ? verificationDate : target.verificationDate || "",
      verifiedBy: status === "Verified" ? verifiedBy : target.verifiedBy || "",
      verificationReason: status === "Rejected" ? (rejectionReason.trim() || "Please update your profile details and resubmit.") : ""
    };

    setUsers((old) => old.map((u) => (u.id === targetUserId ? { ...u, ...patch } : u)));
    if (user?.id === targetUserId) {
      setUser((u) => ({ ...u, ...patch }));
    }

    addAdminLog({
      action: `Provider Profile ${status}`,
      target: target.name,
      referenceId: patch.verifiedProviderId || target.id,
      status
    });

    if (status === "Verified") {
      pushNotification("provider", `Congratulations! Your profile is Verified. Permanent Provider ID: ${assignedId}`);
      showToast(`Provider verified! ID issued: ${assignedId}`);
    } else if (status === "Rejected") {
      pushNotification("provider", `Profile verification rejected. Reason: ${patch.verificationReason}`);
      showToast("Provider verification rejected.", "info");
    } else {
      showToast(`Provider status updated to ${status}.`, "info");
    }
  };

  // Lookup helper for any provider card, booking, or public profile
  const getProviderIdentity = (providerIdOrName) => {
    if (!providerIdOrName) return null;
    const key = String(providerIdOrName).toLowerCase();
    return (
      users.find(
        (u) =>
          u.role === "provider" &&
          (u.id?.toLowerCase() === key ||
            u.providerId?.toLowerCase() === key ||
            u.name?.toLowerCase() === key ||
            u.verifiedProviderId?.toLowerCase() === key)
      ) || null
    );
  };

  const addService = (serviceInput) => {
    const newService = {
      id: `srv-${Date.now()}`,
      providerId: user?.providerId || user?.id || "p1",
      providerName: user?.name || "Service Provider",
      name: user?.name || "Service Provider",
      title: serviceInput.title,
      serviceName: serviceInput.title,
      category: serviceInput.category || "plumbing",
      price: Number(serviceInput.price) || 499,
      location: serviceInput.location || user?.location || "Chennai",
      distance: "2.5 km",
      experience: serviceInput.experience || user?.experience || "5 years",
      about: serviceInput.about || "Quality local service.",
      skills: serviceInput.skills?.length ? serviceInput.skills : ["Verified Service"],
      image:
        serviceInput.image ||
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700",
      rating: 5.0,
      reviews: 0,
      available: true,
      approvalStatus: "Pending",
      rejectionReason: "",
      submittedAt: new Date().toISOString().slice(0, 10)
    };
    setServices((old) => [newService, ...old]);
    pushNotification("admin", `New service "${newService.title}" submitted by ${newService.providerName} for approval.`);
    pushNotification("provider", `Service "${newService.title}" submitted to Admin for approval.`);
    showToast("Service submitted for Admin approval!");
    return newService;
  };

  const updateService = (serviceId, updates, resubmit = false) => {
    setServices((old) =>
      old.map((s) =>
        s.id === serviceId
          ? {
              ...s,
              ...updates,
              serviceName: updates.title || s.serviceName,
              ...(resubmit ? { approvalStatus: "Pending", rejectionReason: "" } : {})
            }
          : s
      )
    );
    if (resubmit) {
      pushNotification("admin", `Updated service "${updates.title || "listing"}" resubmitted for approval.`);
      showToast("Service resubmitted to Admin!");
    } else {
      pushNotification("provider", "Service details updated.");
      showToast("Service updated!");
    }
  };

  const deleteService = (serviceId) => {
    setServices((old) => old.filter((s) => s.id !== serviceId));
    showToast("Service deleted.", "info");
  };

  const setServiceApproval = (serviceId, approvalStatus, rejectionReason = "") => {
    const target = services.find((s) => s.id === serviceId);
    setServices((old) =>
      old.map((s) =>
        s.id === serviceId
          ? { ...s, approvalStatus, rejectionReason: approvalStatus === "Rejected" ? rejectionReason : "" }
          : s
      )
    );
    if (target) {
      addAdminLog({
        action: `Service ${approvalStatus}`,
        target: `${target.title} (${target.providerName})`,
        referenceId: target.id,
        status: approvalStatus
      });
      pushNotification(
        "provider",
        `Your service "${target.title}" was ${approvalStatus.toLowerCase()} by Admin.${
          approvalStatus === "Rejected" && rejectionReason ? ` Reason: ${rejectionReason}` : ""
        }`
      );
      if (approvalStatus === "Approved") {
        pushNotification("customer", `New approved service available: "${target.title}" by ${target.providerName}.`);
      }
      showToast(`Service ${approvalStatus.toLowerCase()}!`);
    }
  };

  const addBooking = (booking) => {
    const newBooking = {
      ...booking,
      id: `SE${Math.floor(1000 + Math.random() * 9000)}`,
      status: "Requested",
      reviewed: false,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    setBookings((old) => [newBooking, ...old]);
    pushNotification("customer", `Booking ${newBooking.id} requested for ${newBooking.service}.`);
    pushNotification("provider", `New booking request (${newBooking.id}) from ${newBooking.customer} for ${newBooking.service}.`);
    pushNotification("admin", `New booking ${newBooking.id} created on platform.`);
    showToast(`Booking ${newBooking.id} confirmed!`);
    return newBooking;
  };

  const updateBooking = (id, status) => {
    const target = bookings.find((b) => b.id === id);
    setBookings((old) =>
      old.map((booking) => (booking.id === id ? { ...booking, status } : booking))
    );
    if (target) {
      pushNotification("customer", `Booking ${id} (${target.service}) status updated to ${status}.`);
      if (status === "Cancelled") {
        pushNotification("provider", `Booking ${id} was cancelled by ${target.customer}.`);
      }
      showToast(`Booking #${id} marked as ${status}.`);
    }
  };

  const addReview = ({ bookingId, serviceId, providerId, providerName, serviceName, rating, comment }) => {
    if (reviews.some((r) => r.bookingId === bookingId)) {
      showToast("You have already reviewed this booking.", "info");
      return null;
    }
    const newReview = {
      id: `rev-${Date.now()}`,
      bookingId,
      serviceId,
      providerId,
      providerName,
      serviceName,
      customerName: user?.name || "Demo Customer",
      rating: Number(rating),
      comment: comment.trim(),
      createdAt: new Date().toISOString().slice(0, 10)
    };
    setReviews((old) => [newReview, ...old]);
    setBookings((old) =>
      old.map((b) => (b.id === bookingId ? { ...b, reviewed: true, rating: Number(rating) } : b))
    );
    setServices((old) =>
      old.map((s) => {
        if (s.id === serviceId || s.providerId === providerId) {
          const totalReviews = (s.reviews || 0) + 1;
          const nextRating = Number((((s.rating || 5) * (s.reviews || 0) + Number(rating)) / totalReviews).toFixed(1));
          return { ...s, rating: nextRating, reviews: totalReviews };
        }
        return s;
      })
    );
    pushNotification("provider", `${newReview.customerName} left a ${newReview.rating}★ review on ${serviceName}.`);
    pushNotification("customer", `Thank you! Your review for ${providerName} has been published.`);
    showToast("Review submitted! Thank you.");
    return newReview;
  };

  const updateReview = (reviewId, rating, comment) => {
    setReviews((old) =>
      old.map((r) => (r.id === reviewId ? { ...r, rating: Number(rating), comment: comment.trim() } : r))
    );
    showToast("Review updated!");
  };

  const deleteReview = (reviewId) => {
    const target = reviews.find((r) => r.id === reviewId);
    setReviews((old) => old.filter((r) => r.id !== reviewId));
    if (target?.bookingId) {
      setBookings((old) => old.map((b) => (b.id === target.bookingId ? { ...b, reviewed: false } : b)));
    }
    if (user?.role === "admin" && target) {
      addAdminLog({
        action: "Review Removed",
        target: `${target.customerName} on ${target.serviceName}`,
        referenceId: target.id,
        status: "Moderated"
      });
    }
    showToast("Review removed.", "info");
  };

  const toggleFavourite = (serviceId) => {
    const exists = favourites.includes(serviceId);
    setFavourites((old) =>
      exists ? old.filter((id) => id !== serviceId) : [serviceId, ...old]
    );
    showToast(exists ? "Removed from favourites." : "Added to favourites!", "info");
  };


  const addReport = ({ bookingId, providerId, providerName, category, severity = "Medium", description }) => {
    const newReport = {
      id: `REP-${Math.floor(1000 + Math.random() * 9000)}`,
      bookingId: bookingId || "—",
      customerName: user?.name || "Demo Customer",
      providerId,
      providerName,
      category,
      severity,
      description: description.trim(),
      status: "Open",
      providerResponse: "",
      adminNote: "",
      createdAt: new Date().toISOString().slice(0, 10)
    };
    setReports((old) => [newReport, ...old]);
    pushNotification("admin", `New ${severity} report (${newReport.id}) filed against ${providerName} for ${category}.`);
    pushNotification("customer", `Your report (${newReport.id}) has been submitted to ServeEase Trust & Safety.`);
    showToast(`Report ${newReport.id} submitted to Admin.`);
    return newReport;
  };

  const requestProviderReportVerification = (reportId) => {
    const target = reports.find((r) => r.id === reportId);
    if (!target) return;
    setReports((old) =>
      old.map((r) => (r.id === reportId ? { ...r, status: "Awaiting Provider Response" } : r))
    );
    pushNotification("provider", `Admin Verification Required (${reportId}): Please respond to a customer report regarding "${target.category}".`);
    addAdminLog({ action: "Requested Provider Verification", target: target.providerName, referenceId: reportId, status: "Investigating" });
    showToast("Verification request sent to provider.");
  };

  const respondToReport = (reportId, responseText) => {
    if (!responseText.trim()) return;
    const target = reports.find((r) => r.id === reportId);
    setReports((old) =>
      old.map((r) =>
        r.id === reportId ? { ...r, status: "Provider Responded", providerResponse: responseText.trim() } : r
      )
    );
    pushNotification("admin", `${target?.providerName || "Provider"} responded to report ${reportId}. Ready for final decision.`);
    showToast("Your response has been sent to Admin.");
  };

  const resolveReport = (reportId, action, adminNote = "") => {
    const target = reports.find((r) => r.id === reportId);
    if (!target) return;
    const statusMap = { dismiss: "Dismissed", warn: "Warning Issued", remove: "Provider Removed" };
    const nextStatus = statusMap[action] || "Resolved";
    setReports((old) => old.map((r) => (r.id === reportId ? { ...r, status: nextStatus, adminNote } : r)));

    if (action === "warn") {
      setUsers((old) =>
        old.map((u) =>
          u.role === "provider" && (u.providerId === target.providerId || u.name === target.providerName)
            ? { ...u, warnings: (u.warnings || 0) + 1 }
            : u
        )
      );
      pushNotification("provider", `Formal Warning issued on report ${reportId}. Repeated violations may lead to removal.`);
      pushNotification("customer", `Update on ${reportId}: Admin reviewed your report and issued a formal warning to ${target.providerName}.`);
      addAdminLog({ action: "Warning Issued to Provider", target: target.providerName, referenceId: reportId, status: "Warned" });
      showToast(`Warning issued to ${target.providerName}.`, "info");
    } else if (action === "remove") {
      setUsers((old) =>
        old.map((u) =>
          u.role === "provider" && (u.providerId === target.providerId || u.name === target.providerName)
            ? { ...u, status: "Removed", verificationStatus: "Rejected", verificationReason: `Removed following report ${reportId}` }
            : u
        )
      );
      pushNotification("provider", `Account Removed: Your provider account has been suspended following report ${reportId}.`);
      pushNotification("customer", `Update on ${reportId}: ${target.providerName} has been removed from ServeEase.`);
      addAdminLog({ action: "Provider Removed from Platform", target: target.providerName, referenceId: reportId, status: "Removed" });
      showToast(`${target.providerName} removed from platform.`, "info");
    } else {
      pushNotification("customer", `Update on ${reportId}: Report reviewed and closed by Admin.`);
      addAdminLog({ action: "Report Dismissed", target: target.providerName, referenceId: reportId, status: "Dismissed" });
      showToast(`Report ${reportId} dismissed.`, "info");
    }
  };

  const restoreProvider = (providerIdOrName) => {
    setUsers((old) =>
      old.map((u) =>
        u.role === "provider" && (u.providerId === providerIdOrName || u.name === providerIdOrName || u.id === providerIdOrName)
          ? { ...u, status: "Active", verificationStatus: u.verifiedProviderId ? "Verified" : "Pending Verification" }
          : u
      )
    );
    showToast("Provider account restored!");
  };

  const resetDemoData = () => {
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    window.location.reload();
  };

  const value = {
    user,
    users,
    services,
    approvedServices: services.filter((s) => {
      if (s.approvalStatus !== "Approved") return false;
      const prov = users.find((u) => u.role === "provider" && (u.providerId === s.providerId || u.name === s.providerName));
      return prov?.status !== "Removed";
    }),
    bookings,
    reviews,
    favourites,
    notifications,
    availability,
    recentSearches,
    adminLogs,
    reports,
    toast,
    showToast,
    login,
    logout,
    updateProfile,
    submitProviderVerification,
    reviewProviderVerification,
    getProviderIdentity,
    addService,
    updateService,
    deleteService,
    setServiceApproval,
    addBooking,
    updateBooking,
    addReview,
    updateReview,
    deleteReview,
    toggleFavourite,
    setAvailability,
    setNotifications,
    markAllNotificationsRead,
    addRecentSearch,
    addReport,
    requestProviderReportVerification,
    respondToReport,
    resolveReport,
    restoreProvider,
    resetDemoData
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}
