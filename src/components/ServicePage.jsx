import { Link } from "react-router-dom";
import WashingandIron from "../assets/WashingandIron.jpg";
import MonthlyOrders from "../assets/MonthlyOrders.jpg";
import Pickup from "../assets/Pickup.jpg";
import SteamIroning from "../assets/SteamIroning.jpg";
import DryCleaning from "../assets/DryCleaning.jpg";
import BlanketandCurtainCleaning from "../assets/BlanketandCurtainCleaning.png";
import LaundryNavbar from "./Navbar";

// Service data
const services = [
  { title: "Wash & Iron", image: WashingandIron },
  { title: "Monthly Orders", image: MonthlyOrders },
  { title: "Pickup & Delivery", image: Pickup },
  { title: "Steam Ironing", image: SteamIroning },
  { title: "Dry Cleaning", image: DryCleaning },
  { title: "Blanket & Curtain Cleaning", image: BlanketandCurtainCleaning },
];

// Bubble overlay
function Bubble({ className, children, variant = "water" }) {
  const base =
    "absolute flex items-center justify-center rounded-full select-none text-xs font-semibold text-white text-center";

  const variants = {
    water: `
      bg-white/40
      shadow-inner backdrop-blur-sm
    `,
    green: `
      bg-green-600/70
      shadow-[inset_-8px_-8px_18px_rgba(0,0,0,0.25),inset_6px_6px_12px_rgba(255,255,255,0.5)]
    `,
  };

  return (
    <div className={`${base} ${variants[variant]} ${className}`}>
      <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full opacity-70 blur-[2px]" />
      {children}
    </div>
  );
}

export default function Heropage() {
  return (
    <>
      {/* Page Wrapper */}
      <div className="min-h-screen bg-orange-400 flex flex-col items-center relative">
        <h1 className="text-3xl sm:text-4xl font-bold text-white drop-shadow-md mt-12 text-center">
          Our Services
        </h1>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-10 w-full max-w-6xl">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="relative bg-orange-300 rounded-2xl overflow-hidden shadow-xl h-72 flex items-center justify-center transition transform hover:scale-[1.02]"
            >
              {/* Background image */}
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover opacity-90"
              />

              {/* Bubbles */}
              <Bubble variant="water" className="top-4 right-4 w-12 h-12" />
              <Bubble variant="water" className="top-8 left-10 w-9 h-9" />

              {/* Bottom title bubble */}
              <Bubble
                variant="green"
                className="bottom-5 right-5 w-32 h-32 text-sm leading-tight p-2 flex items-center justify-center text-center"
              >
                {service.title}
              </Bubble>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
