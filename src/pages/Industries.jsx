import React, { useState } from "react";
import { motion } from "framer-motion";
import Contact from "../components/Contact";

import {
  FaTools,
  FaCogs,
  FaShieldAlt,
  FaCheck,
  FaFire,
  FaFlask,
  FaTachometerAlt,
  FaLandmark,
  FaCertificate,
  FaHandsHelping,
  FaAnchor,
  FaShip,
  FaArrowRight,
  FaWater,
} from "react-icons/fa";

const tabs = ["Heavy Industries", "Petrochemical", "PSUs", "Marine"];

export default function Industries() {
  const [activeTab, setActiveTab] = useState("Heavy Industries");
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <motion.main
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-white"
    >
      {/* ================= HERO ================= */}
      <motion.section
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative h-[420px] flex items-center justify-center"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://aliceblue-shark-869963.hostingersite.com/Industries/IndustriesWeServe.webp)",
          }}
        />
        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 text-center px-6">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white text-4xl md:text-5xl font-extrabold"
          >
            Industries We Serve
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-4 max-w-2xl mx-auto text-white/90"
          >
            Tailored valve and equipment solutions for diverse industrial
            applications
          </motion.p>
        </div>
      </motion.section>

      {/* ================= TABS ================= */}
      <section className="py-20">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center gap-4 flex-wrap mb-16"
        >
          {tabs.map((tab, index) => (
            <motion.button
              key={tab}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full text-sm font-medium border transition
                ${
                  activeTab === tab
                    ? "bg-[#D34A34] text-white border-[#D34A34]"
                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {tab}
            </motion.button>
          ))}
        </motion.div>

        {/* ================= HEAVY INDUSTRIES ================= */}
        {activeTab === "Heavy Industries" && (
          <motion.div
            key="heavy"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 px-6 items-center"
          >
            <div>
              <motion.h2
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl font-bold mb-6"
              >
                Heavy Industry Solutions
              </motion.h2>

              <motion.p
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-gray-600 leading-relaxed mb-10 max-w-xl"
              >
                Rangeela Engi Tech provides robust valve and equipment solutions
                for heavy industries including mining, construction, and heavy
                machinery manufacturing.
              </motion.p>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mb-10"
              >
                <h3 className="font-semibold mb-4 border-l-4 border-[#D34A34] pl-3">
                  Key Applications:
                </h3>

                <ul className="space-y-3 text-gray-700">
                  <motion.li
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <FaCheck className="text-[#D34A34]" />
                    Mining equipment and material handling
                  </motion.li>
                  <motion.li
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.45 }}
                    className="flex items-center gap-3"
                  >
                    <FaCheck className="text-[#D34A34]" />
                    Construction machinery hydraulic systems
                  </motion.li>
                  <motion.li
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <FaCheck className="text-[#D34A34]" />
                    Steel and Cement plant machinery
                  </motion.li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <h3 className="font-semibold mb-6 border-l-4 border-[#D34A34] pl-3">
                  Our Solutions:
                </h3>

                <div className="flex gap-10">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="text-center"
                  >
                    <FaTools className="text-[#D34A34] text-4xl mx-auto mb-3" />
                    <p className="font-medium">Heavy-Duty Valves</p>
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.8 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="text-center"
                  >
                    <FaCogs className="text-[#D34A34] text-4xl mx-auto mb-3" />
                    <p className="font-medium">Custom Equipment</p>
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.9 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="text-center"
                  >
                    <FaShieldAlt className="text-[#D34A34] text-4xl mx-auto mb-3" />
                    <p className="font-medium">Safety Components</p>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center"
            >
              <motion.img
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                src="https://aliceblue-shark-869963.hostingersite.com/Industries/heavy-industry.webp"
                alt="Heavy Industry"
                className="w-[360px] rounded-xl shadow-lg"
              />
            </motion.div>
          </motion.div>
        )}

        {/* ================= PETROCHEMICAL ================= */}
        {activeTab === "Petrochemical" && (
          <motion.div
            key="petro"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 px-6 items-center"
          >
            <div>
              <motion.h2
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl font-bold mb-6"
              >
                Petrochemical Industry Solutions
              </motion.h2>

              <motion.p
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-gray-600 leading-relaxed mb-10 max-w-xl"
              >
                We supply specialized valves and equipment designed to meet the
                stringent requirements of petrochemical processing, refining,
                and chemical manufacturing operations.
              </motion.p>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mb-10"
              >
                <h3 className="font-semibold mb-4 border-l-4 border-[#D34A34] pl-3">
                  Key Applications:
                </h3>

                <ul className="space-y-3 text-gray-700">
                  <motion.li
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <FaCheck className="text-[#D34A34]" />
                    Refinery process piping & chemical plants
                  </motion.li>
                  <motion.li
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.45 }}
                    className="flex items-center gap-3"
                  >
                    <FaCheck className="text-[#D34A34]" />
                    Oil & gas pipelines and storage tanks
                  </motion.li>
                  <motion.li
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <FaCheck className="text-[#D34A34]" />
                    LNG facilities
                  </motion.li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <h3 className="font-semibold mb-6 border-l-4 border-[#D34A34] pl-3">
                  Our Solutions:
                </h3>

                <div className="flex gap-10">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="text-center"
                  >
                    <FaFire className="text-[#D34A34] text-4xl mx-auto mb-3" />
                    <p className="font-medium">Fire-Safe Valves</p>
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.8 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="text-center"
                  >
                    <FaFlask className="text-[#D34A34] text-4xl mx-auto mb-3" />
                    <p className="font-medium">Corrosion-Resistant</p>
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.9 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="text-center"
                  >
                    <FaTachometerAlt className="text-[#D34A34] text-4xl mx-auto mb-3" />
                    <p className="font-medium">High-Pressure</p>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center"
            >
              <motion.img
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                src="https://aliceblue-shark-869963.hostingersite.com/Industries/PetrochemicalIndustrySolutions.webp"
                alt="Petrochemical Industry"
                className="w-[420px] rounded-xl shadow-lg"
              />
            </motion.div>
          </motion.div>
        )}

        {/* ================= PSUs ================= */}
        {activeTab === "PSUs" && (
          <motion.div
            key="psu"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 px-6 items-center"
          >
            <div>
              <motion.h2
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl font-bold mb-6"
              >
                Public Sector Unit Supplies
              </motion.h2>

              <motion.p
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-gray-600 leading-relaxed mb-10 max-w-xl"
              >
                As a trusted supplier to government and public sector
                undertakings (PSUs), we provide valves and equipment that meet
                strict quality and compliance standards.
              </motion.p>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mb-10"
              >
                <h3 className="font-semibold mb-4 border-l-4 border-[#D34A34] pl-3">
                  Key Applications:
                </h3>

                <ul className="space-y-3 text-gray-700">
                  <motion.li
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <FaCheck className="text-[#D34A34]" />
                    Power generation plants
                  </motion.li>
                  <motion.li
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.45 }}
                    className="flex items-center gap-3"
                  >
                    <FaCheck className="text-[#D34A34]" />
                    Water treatment facilities
                  </motion.li>
                  <motion.li
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <FaCheck className="text-[#D34A34]" />
                    Defense and infrastructure projects
                  </motion.li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <h3 className="font-semibold mb-6 border-l-4 border-[#D34A34] pl-3">
                  Our Solutions:
                </h3>

                <div className="flex gap-10">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="text-center"
                  >
                    <FaLandmark className="text-[#D34A34] text-4xl mx-auto mb-3" />
                    <p className="font-medium">Compliant Products</p>
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.8 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="text-center"
                  >
                    <FaCertificate className="text-[#D34A34] text-4xl mx-auto mb-3" />
                    <p className="font-medium">Quality Certified</p>
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.9 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="text-center"
                  >
                    <FaHandsHelping className="text-[#D34A34] text-4xl mx-auto mb-3" />
                    <p className="font-medium">Long-Term Support</p>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center"
            >
              <motion.img
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                src="https://images.unsplash.com/photo-1581092334607-5f89c5c1a7f6?auto=format&fit=crop&w=800&q=80"
                alt="PSU Industry"
                className="w-[420px] rounded-xl shadow-lg"
              />
            </motion.div>
          </motion.div>
        )}

        {/* ================= MARINE ================= */}
        {activeTab === "Marine" && (
          <motion.div
            key="marine"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 px-6 items-center"
          >
            <div>
              <motion.h2
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl font-bold mb-6"
              >
                Marine & Offshore Solutions
              </motion.h2>

              <motion.p
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-gray-600 leading-relaxed mb-10 max-w-xl"
              >
                Our marine-grade valves and equipment are designed to withstand
                harsh saltwater environments while meeting stringent maritime
                safety standards.
              </motion.p>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mb-10"
              >
                <h3 className="font-semibold mb-4 border-l-4 border-[#D34A34] pl-3">
                  Key Applications:
                </h3>

                <ul className="space-y-3 text-gray-700">
                  <motion.li
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <FaCheck className="text-[#D34A34]" />
                    Shipbuilding and repair
                  </motion.li>
                  <motion.li
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.45 }}
                    className="flex items-center gap-3"
                  >
                    <FaCheck className="text-[#D34A34]" />
                    Offshore platforms & ballast systems
                  </motion.li>
                  <motion.li
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <FaCheck className="text-[#D34A34]" />
                    Seawater cooling systems
                  </motion.li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <h3 className="font-semibold mb-6 border-l-4 border-[#D34A34] pl-3">
                  Our Solutions:
                </h3>

                <div className="flex gap-10">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="text-center"
                  >
                    <FaAnchor className="text-[#D34A34] text-4xl mx-auto mb-3" />
                    <p className="font-medium">Marine-Grade</p>
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.8 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="text-center"
                  >
                    <FaShip className="text-[#D34A34] text-4xl mx-auto mb-3" />
                    <p className="font-medium">Class Approved</p>
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.9 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="text-center"
                  >
                    <FaWater className="text-[#D34A34] text-4xl mx-auto mb-3" />
                    <p className="font-medium">Seawater Compatible</p>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center"
            >
              <motion.img
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                src="https://aliceblue-shark-869963.hostingersite.com/Industries/MarineOffshoreSolutions.webp"
                alt="Marine Industry"
                className="w-[420px] rounded-xl shadow-lg"
              />
            </motion.div>
          </motion.div>
        )}
      </section>

      {/* ================= INDUSTRY SUCCESS STORIES ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold text-center mb-16"
          >
            Industry <span className="text-[#E4572E]">Success Stories</span>
          </motion.h2>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-10">
            {/* CARD 1 */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >
              <div className="relative">
                <img
                  src="https://aliceblue-shark-869963.hostingersite.com/Industries/RefineryValveUpgradeProject.webp"
                  alt="Heavy Industry"
                  className="w-full h-56 object-cover"
                />
                <span className="absolute top-4 right-4 bg-[#E4572E] text-white text-xs font-semibold px-4 py-1 rounded-full">
                  Heavy Industry
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold mb-3">
                  Reliable Valve Solution for Steel Plant
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Provided high-temperature ball valves for a major steel
                  plant's cooling system, reducing downtime by 40%.
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={scrollToTop}
                  className="border border-[#E4572E] text-[#E4572E] px-6 py-2 rounded-md text-sm font-medium hover:bg-[#E4572E] hover:text-white transition"
                >
                  READ MORE
                </motion.button>
              </div>
            </motion.div>

            {/* CARD 2 */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >
              <div className="relative">
                <img
                  src="https://aliceblue-shark-869963.hostingersite.com/Industries/RefineryValveUpgradeProject.webp"
                  alt="Petrochemical"
                  className="w-full h-56 object-cover"
                />
                <span className="absolute top-4 right-4 bg-[#E4572E] text-white text-xs font-semibold px-4 py-1 rounded-full">
                  Petrochemical
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold mb-3">
                  Refinery Valve Upgrade Project
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Supplied API-certified check valves for a refinery expansion,
                  meeting all safety and performance requirements.
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={scrollToTop}
                  className="border border-[#E4572E] text-[#E4572E] px-6 py-2 rounded-md text-sm font-medium hover:bg-[#E4572E] hover:text-white transition"
                >
                  READ MORE
                </motion.button>
              </div>
            </motion.div>

            {/* CARD 3 */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >
              <div className="relative">
                <img
                  src="https://aliceblue-shark-869963.hostingersite.com/Industries/ShipyardPackage.webp"
                  alt="Marine"
                  className="w-full h-56 object-cover"
                />
                <span className="absolute top-4 right-4 bg-[#E4572E] text-white text-xs font-semibold px-4 py-1 rounded-full">
                  Marine
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold mb-3">
                  Shipyard Valve Package
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Delivered complete valve package for new vessel construction,
                  including DNV-certified components.
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={scrollToTop}
                  className="border border-[#E4572E] text-[#E4572E] px-6 py-2 rounded-md text-sm font-medium hover:bg-[#E4572E] hover:text-white transition"
                >
                  READ MORE
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <motion.section
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative py-32 bg-gradient-to-r from-[#0F0F0F] via-[#3A3A3A] to-[#0F0F0F]"
      >
        <div className="max-w-7xl mx-auto px-6 text-center text-white">
          {/* Heading */}
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold mb-6"
          >
            Need Custom Solutions for Your Industry?
          </motion.h2>

          {/* Sub text */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl mx-auto text-gray-300 mb-16 text-sm md:text-base leading-relaxed"
          >
            Our engineering team can develop specialized valve and equipment
            solutions tailored to your specific industrial requirements.
          </motion.p>

          {/* Icons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-3xl mx-auto mb-16">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              whileHover={{ scale: 1.1 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="text-[#E4572E] text-3xl">
                <i className="fas fa-edit text-4xl"></i>
              </div>
              <p className="text-sm font-medium">Custom Design</p>
            </motion.div>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              whileHover={{ scale: 1.1 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="text-[#E4572E] text-3xl">
                <i className="fas fa-clipboard-check text-4xl"></i>
              </div>
              <p className="text-sm font-medium">Technical Consultation</p>
            </motion.div>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
              whileHover={{ scale: 1.1 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="text-[#E4572E] text-3xl">
                <i className="fas fa-cogs text-4xl"></i>
              </div>
              <p className="text-sm font-medium">Prototype Development</p>
            </motion.div>
          </div>

          {/* Button */}
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              document
                .getElementById("contact-section")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-[#E4572E] hover:bg-[#E8751A] transition px-8 py-4 text-sm font-semibold rounded-md uppercase tracking-wide"
          >
            Discuss Your Project
          </motion.button>
        </div>
      </motion.section>

      {/* ================= CONTACT ================= */}
      <section id="contact-section">
        <Contact />
      </section>
    </motion.main>
  );
}
