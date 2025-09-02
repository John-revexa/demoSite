import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function EcommerceLandingPage() {
  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const contactRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">
            Revexa Technologies
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-8 font-semibold">
            <li>
              <button
                onClick={() => scrollToSection(aboutRef)}
                className="hover:text-indigo-600"
              >
                About
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection(servicesRef)}
                className="hover:text-indigo-600"
              >
                Services
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection(contactRef)}
                className="hover:text-indigo-600"
              >
                Contact
              </button>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? (
                <HiX className="w-7 h-7" />
              ) : (
                <HiMenu className="w-7 h-7" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.ul
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white shadow-md px-6 py-5 space-y-6 font-semibold"
            >
              <li>
                <button
                  onClick={() => scrollToSection(aboutRef)}
                  className="block w-full text-left hover:text-indigo-600"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection(servicesRef)}
                  className="block w-full text-left hover:text-indigo-600"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection(contactRef)}
                  className="block w-full text-left hover:text-indigo-600"
                >
                  Contact
                </button>
              </li>
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      {/* Hero Section */}
      <section
        className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-indigo-600 to-purple-600 text-white px-4"
        style={{
          backgroundImage: `url('/images/ecom_bg.jpg')`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold drop-shadow-xl"
        >
          Revexa Technologies
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-4 text-lg md:text-xl max-w-2xl font-bold drop-shadow-xl"
        >
          End-to-End Ecommerce Solutions — Catalog Management, Marketplace
          Services, SEO, IT, Marketing, and Virtual Assistance.
        </motion.p>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="py-16 md:py-30 bg-white">
        <div className="container mx-auto px-6">
          <motion.h3
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-indigo-600"
          >
            About Us
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-6 text-center max-w-3xl mx-auto text-lg text-gray-700"
          >
            Revexa Technologies is a one-stop solution for all your ecommerce
            business needs. With expertise in product cataloging, marketplace
            integrations, SEO, IT services, marketing campaigns, and virtual
            assistance, we help businesses scale seamlessly.
          </motion.p>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="py-16 md:py-30 bg-gray-50">
        <div className="container mx-auto px-6">
          <motion.h3
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-indigo-600"
          >
            Our Services
          </motion.h3>
          <div className="grid gap-8 mt-10 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Catalog Management",
                img: "images/catalogue_management.jpg",
                desc: "From data entry and taxonomy creation to catalog optimization and platform listing, we ensure accuracy and efficiency.",
              },
              {
                title: "Marketplace Services",
                img: "images/Marketplace.jpg",
                desc: "Comprehensive product listing, inventory and price updates, image editing, and tailored sales reporting.",
              },
              {
                title: "SEO Services",
                img: "images/SEO.jpg",
                desc: "Boost your online visibility with technical, on-page, off-page, and ecommerce search optimization.",
              },
              {
                title: "IT Services",
                img: "images/IT-Services.jpg",
                desc: "Custom IT solutions to streamline your ecommerce operations and enhance business scalability.",
              },
              {
                title: "Marketing Services",
                img: "images/Marketing.jpg",
                desc: "Strategic campaigns on Instagram, Facebook, LinkedIn, and Twitter to drive engagement and conversions.",
              },
              {
                title: "Virtual Assistance",
                img: "images/Virtual.jpg",
                desc: "Dedicated assistants for chat, email, and online store management, ensuring seamless customer support.",
              },
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow"
              >
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <div className="p-6">
                  <h4 className="text-xl font-bold text-indigo-600">
                    {service.title}
                  </h4>
                  <p className="mt-2 text-gray-700">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="py-16 md:py-30 bg-white">
        <div className="container mx-auto px-6">
          <motion.h3
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-indigo-600"
          >
            Contact Us
          </motion.h3>
          <motion.form
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto mt-8 bg-gray-50 p-6 rounded-lg shadow-md"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <input
                type="text"
                placeholder="Your Name"
                className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
            </div>
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full mt-4 p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
            ></textarea>
            <button
              type="submit"
              className="mt-4 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Send Message
            </button>
          </motion.form>
        </div>

        {/* Social Media Icons */}
        <div className="mt-6 flex justify-center space-x-2 md:space-x-6">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative text-indigo-600 hover:text-white hover:bg-indigo-600 p-3 rounded-full transition-transform transform hover:scale-110"
          >
            <FaLinkedinIn className="text-2xl" />
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-sm bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              LinkedIn
            </span>
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative text-indigo-600 hover:text-white hover:bg-indigo-600 p-3 rounded-full transition-transform transform hover:scale-110"
          >
            <FaFacebookF className="text-2xl" />
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-sm bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Facebook
            </span>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative text-indigo-600 hover:text-white hover:bg-indigo-600 p-3 rounded-full transition-transform transform hover:scale-110"
          >
            <FaInstagram className="text-2xl" />
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-sm bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Instagram
            </span>
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative text-indigo-600 hover:text-white hover:bg-indigo-600 p-3 rounded-full transition-transform transform hover:scale-110"
          >
            <FaXTwitter className="text-2xl" />
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-sm bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Twitter
            </span>
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative text-indigo-600 hover:text-white hover:bg-indigo-600 p-3 rounded-full transition-transform transform hover:scale-110"
          >
            <FaYoutube className="text-2xl" />
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-sm bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              YouTube
            </span>
          </a>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative text-indigo-600 hover:text-white hover:bg-indigo-600 p-3 rounded-full transition-transform transform hover:scale-110"
          >
            <FaWhatsapp className="text-2xl" />
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-sm bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              WhatsApp
            </span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-600 text-white py-6 text-center">
        © {new Date().getFullYear()} Revexa Technologies. All rights reserved.
      </footer>
    </div>
  );
}
