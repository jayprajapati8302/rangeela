import React, { useState, useEffect } from "react";
import { Phone, Mail, Menu, X } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { NavLink, Link } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🔥 Reusable nav link class
  const navClass = ({ isActive }) =>
    `relative hover:text-[#D34A34] transition ${
      isActive
        ? "text-[#D34A34] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-[#D34A34]"
        : ""
    }`;

  return (
    <>
      {/* ================= TOP BAR ================= */}
      <div className="bg-white border-b text-sm text-gray-600">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <i className="fas fa-phone"></i>
              <span className="hidden sm:inline">+91 99999 99999</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-envelope"></i>
              <span>info@rangeelaengitech.com</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <FaFacebookF className="cursor-pointer hover:text-[#D34A34]" />
            <FaLinkedinIn className="cursor-pointer hover:text-[#D34A34]" />
            <FaTwitter className="cursor-pointer hover:text-[#D34A34]" />
          </div>
        </div>
      </div>

      {/* ================= MAIN HEADER ================= */}
      <header
        className={`bg-white sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          {/* LOGO */}
          <Link to="/" className="flex items-center">
            <img
              src="https://aliceblue-shark-869963.hostingersite.com/logo.png"
              alt="Rangeelaa Engi Tech LLP"
              className="h-12 max-w-[180px] object-contain"
            />
          </Link>

          {/* ================= DESKTOP NAV ================= */}
          <nav className="hidden md:flex items-center gap-10 text-gray-800 font-medium">
            <NavLink to="/" className={navClass}>
              Home
            </NavLink>

            <NavLink to="/products" className={navClass}>
              Products
            </NavLink>

            <NavLink to="/industries" className={navClass}>
              Industries
            </NavLink>

            <NavLink to="/about" className={navClass}>
              About Us
            </NavLink>

            <NavLink to="/contact" className={navClass}>
              Contact
            </NavLink>
          </nav>

          {/* ================= MOBILE BUTTON ================= */}
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {/* ================= MOBILE MENU ================= */}
        {open && (
          <div className="md:hidden bg-white border-t shadow-sm">
            <div className="flex flex-col gap-4 px-6 py-6 text-gray-800 font-medium">
              <Link to="/" onClick={() => setOpen(false)}>
                Home
              </Link>
              <Link to="/products" onClick={() => setOpen(false)}>
                Products
              </Link>
              <Link to="/industries" onClick={() => setOpen(false)}>
                Industries
              </Link>
              <Link to="/about" onClick={() => setOpen(false)}>
                About Us
              </Link>
              <Link to="/contact" onClick={() => setOpen(false)}>
                Contact
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
