import { Link } from "react-router-dom";
import logo from "../assets/Logo1.jpg";
import { useNavigate } from "react-router-dom";

export default function LaundryNavbar() {
  const navigate = useNavigate();
  return (
    <nav className="bg-[#ff8904] flex items-center justify-between h-[100px] px-6 py-3 shadow-md sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center">
        <img src={logo} alt="City Wash Logo" className="h-12" />
      </div>

      {/* Navigation Links */}
      <div className="flex space-x-8 justify-between text-white font-semibold">
        <a href="#home" className="hover:text-green-600 transition">Home</a>
        <a href="#booking" className="hover:text-green-600 transition">Book Now</a>
        <a href="#about" className="hover:text-green-600 transition">About Us</a>
        <a href="#services" className="hover:text-green-600 transition">Services</a>
        <a href="#contact" className="hover:text-green-600 transition">Contact Us</a>

      </div>

      {/* Login Button */}
      <div>
        <button onClick={() => navigate("/")} className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-md shadow">
          Login
        </button>
      </div>
    </nav>
  );
}
