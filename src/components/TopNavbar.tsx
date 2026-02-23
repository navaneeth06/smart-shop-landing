import React, { useState, useEffect } from "react";
import logo from "../assets/logo.svg"; // default logo
import logo2 from "../assets/logo-2.svg"; // logo to show on scroll
import { Link } from "react-router-dom";

const TopNavbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll function
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsOpen(false); // close mobile menu on click
    }
  };

  const navLinks = ["home", "features", "testimonials", "pricing"];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div>
          <img
            src={isScrolled ? logo2 : logo}
            alt="Logo"
            className="h-10 transition-all duration-300"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          {navLinks.map((id) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`font-medium transition ${
                isScrolled
                  ? "text-gray-700 hover:text-indigo-600"
                  : "text-white hover:text-gray-200"
              }`}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
          <Link to="/login">
            <button
              className={`px-4 py-2 rounded-lg font-semibold shadow-lg transition ${
                isScrolled
                  ? "bg-gray-900 text-white hover:bg-gray-800"
                  : "bg-white text-gray-700/90 hover:bg-gray-100"
              }`}
            >
              Get Started
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`focus:outline-none transition ${
              isScrolled ? "text-gray-700" : "text-white"
            }`}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className={`md:hidden px-6 py-4 space-y-3 transition ${
            isScrolled ? "bg-white shadow-md" : "bg-transparent text-white"
          }`}
        >
          {navLinks.map((id) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`block font-medium w-full text-left ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}

          <Link to="/login">
            <button
              className={`w-full px-4 py-2 rounded-lg font-semibold shadow-lg transition ${
                isScrolled
                  ? "bg-gray-900 text-white hover:bg-gray-800"
                  : "bg-white text-gray-700/90 hover:bg-gray-100"
              }`}
            >
              Get Started
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default TopNavbar;
