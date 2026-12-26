import { Navigate, Route, Routes } from "react-router-dom";
import { useApp } from "./context/AppContext";

import HomePage from "./pages/home/HomePage";
import AuthPage from "./pages/auth/AuthPage";
import DashboardLayout from "./layouts/DashboardLayout";
import ProviderVerificationGate from "./pages/provider/ProviderVerificationGate";

import {
  CustomerDashboard, DiscoverServices, ProviderDetails,
  MyBookings, Favourites
} from "./pages/customer/CustomerPages";

import {
  ProviderDashboard, BookingRequests, ManageServices,
  Availability
} from "./pages/provider/ProviderPages";

import {
  AdminDashboard, ManageProviders, ManageCustomers,
  ManageBookings, ManageComplaints
} from "./pages/admin/AdminPages";

import {
  CustomerDigitalProfile,
  ProviderDigitalProfile,
  AdminDigitalProfile,
  AdminProviderVerification,
  PublicProviderProfile,
  VerifyProviderIdPage
} from "./pages/profiles/DigitalProfiles";

function Protected({ role, children }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={`/${user.role}`} replace />;
  // Providers must complete full-page document verification before accessing their dashboard
  if (role === "provider" && (user.verificationStatus !== "Verified" || !user.verifiedProviderId)) {
    return <Navigate to="/provider/verify" replace />;
  }
  return children;
}

function RoleLayout({ role }) {
  return <Protected role={role}><DashboardLayout role={role} /></Protected>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route path="/verify-id" element={<VerifyProviderIdPage />} />
      <Route path="/provider-profile/:id" element={<PublicProviderProfile />} />
      <Route path="/provider/verify" element={<ProviderVerificationGate />} />

      <Route path="/customer" element={<RoleLayout role="customer" />}>
        <Route index element={<CustomerDashboard />} />
        <Route path="discover" element={<DiscoverServices />} />
        <Route path="providers/:id" element={<ProviderDetails />} />
        <Route path="bookings" element={<MyBookings />} />
        <Route path="favourites" element={<Favourites />} />
        <Route path="profile" element={<CustomerDigitalProfile />} />
      </Route>

      <Route path="/provider" element={<RoleLayout role="provider" />}>
        <Route index element={<ProviderDashboard />} />
        <Route path="requests" element={<BookingRequests />} />
        <Route path="services" element={<ManageServices />} />
        <Route path="availability" element={<Availability />} />
        <Route path="profile" element={<ProviderDigitalProfile />} />
      </Route>

      <Route path="/admin" element={<RoleLayout role="admin" />}>
        <Route index element={<AdminDashboard />} />
        <Route path="verifications" element={<AdminProviderVerification />} />
        <Route path="providers" element={<ManageProviders />} />
        <Route path="customers" element={<ManageCustomers />} />
        <Route path="bookings" element={<ManageBookings />} />
        <Route path="complaints" element={<ManageComplaints />} />
        <Route path="profile" element={<AdminDigitalProfile />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
