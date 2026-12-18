import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Navbar from "./components/Navbar";
import HowItWorks from "./pages/HowItWorks";
import HowItWorksOverview from "./pages/HowItWorksOverview";
import Shop from "./pages/Shop";
import Footer from "./components/Footer";
import Contact from "./pages/Contact";
import Pricing from "./pages/Pricing";
import WebsiteDetails from "./pages/WebsiteDetails";
import SellerDashboard from "./pages/SellerDashboard";
import Profile from "./pages/Profile";
import Checkout from "./pages/Checkout";

function Layout() {
  const location = useLocation();

  const hideLayout =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/seller-dashboard";

  return (
    <>
      {!hideLayout && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/how-it-works" element={<HowItWorksOverview />} />
        <Route path="/how-it-works/buyers" element={<HowItWorks />} />
        <Route path="/how-it-works/developers" element={<HowItWorks />} />

        <Route path="/shop" element={<Shop />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/website/:id" element={<WebsiteDetails />} />
        <Route path="/checkout" element={<Checkout />} />

        <Route path="/seller-dashboard" element={<SellerDashboard />} />
        <Route path="/profile" element={<Profile />} />
        
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;