
import { createContext, useContext, useEffect, useState } from "react";
import { initialBookings } from "../data/demoBookings";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("serveease_user")) || null;
    } catch {
      return null;
    }
  });

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem("serveease_bookings");
      return saved ? JSON.parse(saved) : initialBookings;
    } catch {
      return initialBookings;
    }
  });

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    localStorage.setItem("serveease_bookings", JSON.stringify(bookings));
  }, [bookings]);

  const login = (data) => {
    setUser(data);
    localStorage.setItem("serveease_user", JSON.stringify(data));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("serveease_user");
  };

  const addBooking = (booking) => {
    const newBooking = {
      ...booking,
      id: `SE${Date.now()}`,
      status: "Requested",
      createdAt: new Date().toISOString().slice(0, 10)
    };
    setBookings((old) => [newBooking, ...old]);
    setNotifications((old) => [
      { id: Date.now(), message: "Your booking request was created." },
      ...old
    ]);
    return newBooking;
  };

  const updateBooking = (id, status) => {
    setBookings((old) =>
      old.map((booking) =>
        booking.id === id ? { ...booking, status } : booking
      )
    );
  };

  const value = {
    user,
    bookings,
    notifications,
    login,
    logout,
    addBooking,
    updateBooking,
    setNotifications
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}
