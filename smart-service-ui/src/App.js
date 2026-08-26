import {BrowserRouter, Routes, Route} from "react-router-dom"
import React from "react";
import Login from "./pages/common/Login";
import Register from "./pages/common/Register";
import Home from "./pages/common/Home";
import Services from "./pages/user/Services";
import MyBookings from "./pages/user/MyBookings";
import ProviderDashboard from "./pages/provider/ProviderDashboard";
import Layout from "./components/Layout";
import ServiceDetails from "./pages/user/ServiceDetails";
import Profile from "./pages/common/Profile"
import ChangePassword from "./pages/common/ChangePassword";
import AddService from "./pages/provider/AddServices";
import MyServices from "./pages/provider/MyServices";
import BookingRequests from "./pages/provider/BookingRequest";
import BookingHistory from "./pages/provider/BookingHistory";
import ProviderReviews from "./pages/provider/Review";
import Chats from "./pages/common/Chat"
import AdminDashboard from "./pages/Admin/AdminDashboard";
import PaymentHistory from "./pages/user/PaymentHistory";
import Earnings from "./pages/provider/Earnings";
import ManageUsers from "./pages/Admin/ManageUsers";
import ManageProviders from "./pages/Admin/ManageProviders";
import ManageServices from "./pages/Admin/ManageServices";
import ManageBookings from "./pages/Admin/ManageBookings";
import ManageReviews from "./pages/Admin/ManageReviews";
import BookingReport from "./pages/Reports/BookingReport";
import RevenueReport from "./pages/Reports/RevenueReport";
import ProviderEarningsReport from "./pages/Reports/ProviderEarningsReport";
import UserReport from "./pages/Reports/UserReport";
import ServiceReport from "./pages/Reports/ServiceReport";
import Chatbot from "./components/Chatbot";

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/home" element={<Layout><Home /></Layout>} />
      <Route path="/services" element={<Layout><Services /></Layout>} />
      <Route path="/my-bookings" element={<Layout><MyBookings /></Layout>} />
      <Route path="/provider-dashboard" element={<Layout><ProviderDashboard /></Layout>} />
      <Route path="/service/:id" element={<Layout><ServiceDetails /></Layout>} />
      <Route path="/profile" element={<Layout><Profile /></Layout>} />
      <Route path="/change-password" element={<Layout><ChangePassword /></Layout>} />
      <Route path="/add-service" element={<Layout><AddService /></Layout>} />
      <Route path="/my-services" element={<Layout><MyServices /></Layout>} />
      <Route path="/booking-requests" element={<Layout><BookingRequests /></Layout>} />
      <Route path="/booking-history" element={<Layout><BookingHistory /></Layout>} />
      <Route path="/user-review" element={<Layout><ProviderReviews /></Layout>} />
      <Route path="/chat/:bookingId" element={<Layout><Chats /></Layout>} />
      <Route path="/admin-dashboard" element={<Layout><AdminDashboard /></Layout>} />
      <Route path="/payments" element={<Layout><PaymentHistory /></Layout>} />
      <Route path="/earnings" element={<Layout><Earnings /></Layout>} />
      <Route path="/manage-users" element={<Layout><ManageUsers /></Layout>} />
      <Route path="/manage-providers" element={<Layout><ManageProviders /></Layout>} />
      <Route path="/manage-services" element={<Layout><ManageServices /></Layout>} />
      <Route path="/manage-bookings" element={<Layout><ManageBookings /></Layout>} />
      <Route path="/manage-reviews" element={<Layout><ManageReviews /></Layout>} />
      <Route path="/booking-report" element={<Layout><BookingReport /></Layout>} />
      <Route path="/revenue-report" element={<Layout><RevenueReport /></Layout>} />
      <Route path="/provider-report" element={<Layout><ProviderEarningsReport /></Layout>} />
      <Route path="/user-report" element={<Layout><UserReport /></Layout>} />
      <Route path="/service-report" element={<Layout><ServiceReport /></Layout>} />
    </Routes>
    <Chatbot />
    </BrowserRouter>
  )
}

export default App;