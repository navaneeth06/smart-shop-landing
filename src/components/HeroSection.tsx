import React from "react";
import heroImage from "../assets/hero-bg.jpg";
import { Link } from "react-router-dom";

const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white relative"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-32 flex flex-col-reverse md:flex-row items-center backdrop-brightness-90">
        {/* Left content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-5xl font-bold mb-4 text-gray-200/90">
            Analytics Dashboard
          </h1>
          <p className="mb-6 text-lg text-gray-200/70">
            Monitor, analyze, and optimize your business with our intuitive SaaS
            analytics platform.
          </p>
          <Link to="/login">
            <button className="bg-white text-gray-700/90 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-gray-100 transition">
              Get Started
            </button>
          </Link>
        </div>

        {/* Right image (optional overlay) */}
        <div className="md:w-1/2 mb-8 md:mb-0">
          {/* <img
            src={heroImage}
            alt="Dashboard Preview"
            className="rounded-lg shadow-lg hidden md:block"
          /> */}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
