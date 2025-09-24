import { FaWhatsapp, FaUser, FaPhone, FaEnvelope, FaHome } from "react-icons/fa";
import hero from "../assets/contact-hero.png";

export default function ContactPage() {
  return (
    <>
      <div className="min-h-screen w-full bg-white flex items-center justify-center px-4 py-10">
        {/* Main Contact Card */}
        <div
          className="relative w-[1000px] max-w-6xl bg-[#f9bd7f]
        rounded-tl-[400px] rounded-bl-[400px] rounded-tr-[300px] 
        p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-12 shadow-2xl"
        >
          {/* Left: Illustration */}
          <div className="flex-shrink-0 w-40 sm:w-56 md:w-72 lg:w-80 flex justify-center">
            <img
              src={hero}
              alt="contact-hero"
              className="w-full object-contain drop-shadow-xl -mt-4 md:-mt-10"
            />
          </div>

          {/* Right: Contact Form */}
          <div className="flex-1 w-full">
            <h1 className="text-white text-2xl md:text-3xl font-bold text-center mb-6">
              Contact Us
            </h1>
            <form className="space-y-4">
              {/* Name */}
              <div className="w-[80%] mx-auto">
                <label className="flex items-center gap-2 text-white font-semibold mb-1">
                  <FaUser /> Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-orange-200 placeholder-black py-3 px-4 rounded-lg outline-none text-sm shadow-md"
                />
              </div>

              {/* Phone */}
              <div className="w-[80%] mx-auto">
                <label className="flex items-center gap-2 text-white font-semibold mb-1">
                  <FaPhone className="rotate-90" /> Phone
                </label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full bg-orange-200 placeholder-black py-3 px-4 rounded-lg outline-none text-sm shadow-md"
                />
              </div>

              {/* Email */}
              <div className="w-[80%] mx-auto">
                <label className="flex items-center gap-2 text-white font-semibold mb-1">
                  <FaEnvelope /> Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-orange-200 placeholder-black py-3 px-4 rounded-lg outline-none text-sm shadow-md"
                />
              </div>

              {/* Address */}
              <div className="w-[80%] mx-auto">
                <label className="flex items-center gap-2 text-white font-semibold mb-1">
                  <FaHome /> Address
                </label>
                <input
                  type="text"
                  placeholder="Enter your address"
                  className="w-full bg-orange-200 placeholder-black py-3 px-4 rounded-lg outline-none text-sm shadow-md"
                />
              </div>

              {/* Message */}
              <div className="w-[80%] mx-auto">
                <label className="flex items-center gap-2 text-white font-semibold mb-1">
                  Message
                </label>
                <textarea
                  placeholder="Enter your message"
                  className="w-full bg-orange-200 placeholder-black py-3 px-4 rounded-lg outline-none text-sm h-24 resize-none shadow-md"
                />
              </div>

              <button
                type="submit"
                className="mx-auto block w-[50%] bg-green-600 text-white py-3 rounded-full shadow-md text-sm font-semibold hover:bg-green-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Floating Call Button */}
        <button className="fixed left-5 bottom-20 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg z-50 hover:scale-110 transition">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 5a2 2 0 012-2h1.6a1 1 0 01.95.68l.8 2.4a1 1 0 01-.25 1.02L6.4 9.6a15 15 0 006 6l2.52-1.3a1 1 0 011.02-.25l2.4.8a1 1 0 01.68.95V19a2 2 0 01-2 2H19C9.6 21 3 14.4 3 5z"
            />
          </svg>
        </button>

        {/* Floating WhatsApp Button */}
        <button className="fixed right-5 bottom-20 w-12 h-12 bg-green-600 rounded-full flex items-center justify-center shadow-lg z-50 hover:scale-110 transition">
          <FaWhatsapp className="h-6 w-6 text-white" />
        </button>
      </div>
    </>
  );
}
