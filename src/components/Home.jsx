import LaundryHero from "./Heropage";
import Services from "./ServicePage";
import AboutUs from "./AboutUs";
import BookingPage from "./BookingPage";
import ContactPage from "./ContactPage";
import Footer from "./Footer";

export default function HomePage() {
  return (
    <>
      <section id="home">
        <LaundryHero />

      </section>

      {/* Booking Section */}
      <section id="booking">
        <BookingPage />
      </section>

      {/* About Us Section */}
      <section id="about">
        <AboutUs />
      </section>

      {/* Services Section */}
      <section id="services">
        <Services />
      </section>

      {/* Contact Section */}
      <section id="contact">
        <ContactPage />
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}
