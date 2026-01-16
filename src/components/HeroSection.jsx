import React from "react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden font-['Segoe_UI',Arial]">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://aliceblue-shark-869963.hostingersite.com/Home/HomeBanner.webp)",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#1E1E1E]/60" />

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] w-full px-4 md:px-6 text-center">
        {/* Heading with animation */}
        <h1
          className="text-[2.5rem] md:text-[3.5rem] lg:text-[4rem] font-bold leading-[1.1] mb-6 text-white tracking-wide font-['Montserrat'] animate-slideDown opacity-0"
          style={{
            animationDelay: "0.3s",
            animationFillMode: "forwards",
          }}
        >
          Your Trusted Partner for Premium Valve Solutions in Gujarat
        </h1>

        {/* Subtitle with animation */}
        <p
          className="text-lg md:text-xl lg:text-2xl text-gray-300 mb-10 max-w-[800px] mx-auto leading-relaxed animate-slideDown opacity-0"
          style={{
            animationDelay: "0.6s",
            animationFillMode: "forwards",
          }}
        >
          Authorized distributor of high-quality ball valves and industrial
          equipment
        </p>

        {/* Buttons with animation */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8 animate-slideDown opacity-0"
          style={{
            animationDelay: "0.9s",
            animationFillMode: "forwards",
          }}
        >
          {/* VIEW PRODUCTS */}
          <button
            onClick={() => navigate("/products")} // ✅ navigate to Products
            className="bg-[#D34A34] text-white hover:bg-[#E8751A] px-8 py-4 text-lg font-semibold uppercase tracking-wider transition-all duration-300 min-w-[220px]"
          >
            View Products
          </button>

          {/* CONTACT US */}
          <button
            onClick={() => navigate("/contact")} // ✅ navigate to Contact
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#1E1E1E] px-8 py-4 text-lg font-semibold uppercase tracking-wider transition-all duration-300 min-w-[220px]"
          >
            Contact Us
          </button>
        </div>
      </div>

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes slideDown {
          0% {
            opacity: 0;
            transform: translateY(-50px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideDown {
          animation: slideDown 1s ease-out;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
