import logo from "../assets/Logo.jpg";
export default function Footer() {
  return (
    <footer className="bg-[#f79b00] text-white pt-12 pb-6 relative">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & description */}
        <div>
          <img src={logo} alt="City Wash" className="h-14 mb-4" />
          <p className="text-sm leading-relaxed">
            City Wash is your trusted laundry partner offering fast, affordable,
            and professional care for your clothes. With doorstep pick-up,
            express delivery, and eco-friendly cleaning, we make laundry
            hassle-free—so you can focus on what matters.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-semibold mb-3">Quick links</h3>
          <ul className="space-y-2 text-sm">
            <li>Home</li>
            <li>Book a Service</li>
            <li>About Us</li>
            <li>Services</li>
            <li>Contact Us</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Service Timings */}
        <div>
          <h3 className="font-semibold mb-3">Service Timings</h3>
          <p className="text-sm mb-2">
            <strong>Pick-up & Delivery:</strong>
            <br />
            Available all 7 days – 10:00 AM to 9:00 PM
          </p>
          <p className="text-sm">
            <strong>Customer Support:</strong> 24×7 Support
          </p>
        </div>

        {/* Location */}
        <div>
          <h3 className="font-semibold mb-3">Our Location</h3>
          <p className="text-sm">
            <strong>City Wash Laundry Services</strong>
            <br />
            No. 9, Thendral Nagar,
            <br />
            Sathuvachari, Vellore-632009
            <br />
            +91 81898 00888, +91 88259 65775
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/30 mt-8 pt-4 flex flex-col md:flex-row items-center justify-between px-8">
        <p className="text-sm">
          © 2025 City Wash | A unit of SG Groups | Powered by{" "}
          <span className="font-semibold">Least Action Company</span>
        </p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          {/* Social Icons */}
          <a href="#" aria-label="Instagram">
            <i className="fab fa-instagram text-xl"></i>
          </a>
          <a href="#" aria-label="Facebook">
            <i className="fab fa-facebook text-xl"></i>
          </a>
          <a href="#" aria-label="LinkedIn">
            <i className="fab fa-linkedin text-xl"></i>
          </a>
          <a href="#" aria-label="YouTube">
            <i className="fab fa-youtube text-xl"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
