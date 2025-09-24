import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import '@fortawesome/fontawesome-free/css/all.min.css';
import Heropage from "./components/Heropage";
import ContactPage from "./components/ContactPage";
import BookingPage from "./components/BookingPage";
import ServicesPage from "./components/ServicePage";
import AboutUs from "./components/AboutUs";
import Footer from "./components/Footer";
import HomePage from "./components/Home";
import LaundryNavbar from "./components/Navbar";

export default function App() {
  return (
    <Router>
      <LaundryNavbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<Heropage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/footer" element={<Footer />} />


      </Routes>
    </Router>
  );
}
