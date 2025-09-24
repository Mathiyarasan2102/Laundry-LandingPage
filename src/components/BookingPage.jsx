import CityWashImg from "../assets/f1.jpg"; 
import LaundryNavbar from "./Navbar";

export default function BookingPage() {
  return (
    <>
      <div className="min-h-screen bg-white flex items-center justify-center p-8">
        <div
          className="w-full max-w-6xl flex rounded-3xl overflow-hidden shadow-2xl"
          style={{ height: 640 }}
        >
          {/* LEFT SIDE (image section) */}
          <div className="w-1/2 -mt-3 bg-orange-50 flex items-center justify-center relative">
            <img
              src={CityWashImg}
              alt="CityWash"
              className="h-full w-full rounded-l-3xl"
            />
            {/* Overlay for branding tint */}
            <div className="absolute inset-0 rounded-l-3xl"></div>
          </div>

          {/* RIGHT SIDE (form section) */}
          <div
            className="w-1/2 bg-white p-10 flex flex-col justify-center rounded-r-3xl"
          >
            <h2 className="text-2xl font-bold mb-6 text-orange-600">
              Book Your Laundry Pickup
            </h2>

            {/* Full Name */}
            <label className="text-sm font-medium text-gray-700 mb-2">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              className="mb-4 block w-full rounded-lg border border-gray-300 px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-300"
              placeholder="Full Name"
              type="text"
            />

            {/* Address */}
            <label className="text-sm font-medium text-gray-700 mb-2">
              Address <span className="text-red-500">*</span>
            </label>
            <div className="mb-2">
              <select
                className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-green-300"
                defaultValue="none"
              >
                <option value="none" disabled>
                  No addresses found. Please add an address.
                </option>
              </select>
            </div>

            <button className="text-left text-sm text-green-600 mb-4 hover:underline">
              + Add New Address
            </button>

            {/* Phone Number */}
            <label className="text-sm font-medium text-gray-700 mb-2">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              className="mb-4 block w-full rounded-lg border border-gray-300 px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-300"
              placeholder="Phone Number"
              type="tel"
            />

            {/* Pickup Date */}
            <label className="text-sm font-medium text-gray-700 mb-2">
              Pickup Date <span className="text-red-500">*</span>
            </label>
            <input
              className="mb-6 block w-full rounded-lg border border-gray-300 px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-300"
              placeholder="dd-mm-yyyy"
              type="text"
            />

            {/* Confirm Button */}
            <button
              className="w-full rounded-lg py-3 font-semibold shadow-md bg-green-600 text-white hover:bg-green-700 transition"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
