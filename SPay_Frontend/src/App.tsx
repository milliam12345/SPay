import { BrowserRouter as Router, Routes, Route } from "react-router";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import ForgotPassword from "./pages/AuthPages/ForgotPassword";
import OTP from "./pages/AuthPages/OTP";
import ResetPassword from "./pages/AuthPages/ResetPassword";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/UserProfiles";

import Producer from "./pages/Producer/Producer";
import AddProducer from "./pages/Producer/AddProducer";
import EditProducer from "./pages/Producer/EditProducer";

import Services from "./pages/Services/Services";
import AddServices from "./pages/Services/AddService";
import EditServices from "./pages/Services/EditService";

import Users from "./pages/Users/Users";
import AddUsers from "./pages/Users/AddUsers";
import EditUsers from "./pages/Users/EditUsers";

import Payment from "./pages/Payment/Payment";
import AddPayment from "./pages/Payment/AddPayment";
import EditPayment from "./pages/Payment/EditPayment";

import Location from "./pages/Location/Location";
import AddLocation from "./pages/Location/AddLocation";
import EditLocation from "./pages/Location/EditLocation";

import Report from "./pages/Report/Report";

import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/Home";
import { SearchProvider } from "./context/SearchContext";
import GlobalSearchModal from "./components/search/GlobalSearchModal";
import ProtectedRoute from "./components/auth/ProtectedRoute";

export default function App() {
  return (
    <SearchProvider>
      <Router>
        <ScrollToTop />
        <GlobalSearchModal />
        <Routes>
          {/* Dashboard Layout */}
          <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route index element={<Home />} />

            <Route path="profile" element={<UserProfiles />} />

            {/* Producer */}
            <Route path="producer" element={<Producer />} />
            <Route path="producer/add" element={<AddProducer />} />
            <Route path="producer/edit/:id" element={<EditProducer />} />


            {/* Services */}
            <Route path="services" element={<Services />} />
            <Route path="services/add" element={<AddServices />} />
            <Route path="services/edit/:id" element={<EditServices />} />


            {/* Payment */}
            <Route path="payment" element={<Payment />} />
            <Route path="payment/add" element={<AddPayment />} />
            <Route path="payment/edit/:id" element={<EditPayment />} />


            {/* Location */}
            <Route path="location" element={<Location />} />
            <Route path="location/add" element={<AddLocation />} />
            <Route path="location/edit/:id" element={<EditLocation />} />


            {/* Users */}
            <Route path="users" element={<Users />} />
            <Route path="users/add" element={<AddUsers />} />
            <Route path="users/edit/:id" element={<EditUsers />} />

            <Route path="report" element={<Report />} />



          </Route>

          {/* Auth Layout */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/auth/forgot-password" element={<ForgotPassword />} />
          <Route path="/auth/otp" element={<OTP />} />
          <Route path="/auth/reset-password" element={<ResetPassword />} />

          {/* Fallback Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </SearchProvider>
  );
}
