import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Linkedin,
  Twitter,
  Instagram,
} from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gradient-to-b from-[#1f1f1f] to-[#151515] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* LOGO + ABOUT */}
          <div>
            <img
              src="https://aliceblue-shark-869963.hostingersite.com/rangilawhite.webp"
              alt="Rangeelaa Engi Tech LLP"
              className="h-14 mb-5"
            />

            <p className="text-gray-400 text-sm leading-relaxed">
              Your authorized distributor in Gujarat for a comprehensive
              selection of high-quality industrial valves and equipment.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex gap-4 mt-6">
              {[Facebook, Linkedin, Twitter, Instagram].map((Icon, i) => (
                <div
                  key={i}
                  className="w-9 h-9 border border-gray-600 rounded-full flex items-center justify-center hover:border-white transition cursor-pointer"
                  onClick={scrollToTop}
                >
                  <Icon size={16} />
                </div>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>
                <Link to="/" onClick={scrollToTop} className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  onClick={scrollToTop}
                  className="hover:text-white"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/industries"
                  onClick={scrollToTop}
                  className="hover:text-white"
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  onClick={scrollToTop}
                  className="hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={scrollToTop}
                  className="hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* PRODUCTS */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Products</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>
                <Link
                  to="/products"
                  onClick={scrollToTop}
                  className="hover:text-white"
                >
                  Ball Valves
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  onClick={scrollToTop}
                  className="hover:text-white"
                >
                  Check Valves
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  onClick={scrollToTop}
                  className="hover:text-white"
                >
                  Gas Valves
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  onClick={scrollToTop}
                  className="hover:text-white"
                >
                  Stainless Steel Valves
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  onClick={scrollToTop}
                  className="hover:text-white"
                >
                  Three-Way Valves
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-5 text-gray-400 text-sm">
              <div className="flex gap-3">
                <MapPin size={18} className="text-red-500 mt-1" />
                <span>
                  123 Industrial Area, Ahmedabad,
                  <br />
                  Gujarat
                </span>
              </div>

              <div className="flex gap-3">
                <Phone size={18} className="text-red-500" />
                <span>+91 XXXX XXX XXX</span>
              </div>

              <div className="flex gap-3">
                <Mail size={18} className="text-red-500" />
                <span>info@rangeelaengitech.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-gray-700 mt-14 pt-6 flex flex-col md:flex-row justify-between text-gray-500 text-sm">
          <p>
            © {new Date().getFullYear()} Rangeelaa Engi Tech LLP. All Rights
            Reserved.
          </p>
          <div className="flex gap-6 mt-3 md:mt-0">
            <Link
              to="/privacy-policy"
              onClick={scrollToTop}
              className="hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              onClick={scrollToTop}
              className="hover:text-white"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
