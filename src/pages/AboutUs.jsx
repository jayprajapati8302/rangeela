import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Contact from "../components/Contact";

/* ================= ANIMATION VARIANT ================= */
const fadeUp = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const features = [
  {
    iconClass: "fas fa-bullseye",
    title: "Our Mission",
    description:
      "To be the most trusted provider of industrial valve solutions in Gujarat by offering superior products, technical expertise, and exceptional service that helps our customers succeed.",
  },
  {
    iconClass: "fas fa-eye",
    title: "Our Vision",
    description:
      "To become the preferred partner for industrial fluid control solutions across Western India, recognized for our quality, engineering support, and customer-focused approach.",
  },
  {
    iconClass: "fas fa-handshake",
    title: "Our Values",
    description:
      "Integrity, Technical Excellence, Customer Focus, Innovation, and Reliability guide every aspect of our business and relationships with customers and partners.",
  },
];

const leaders = [
  {
    name: "Rajesh Rangeela",
    position: "Founder & Managing Director",
    description:
      "With over 25 years of experience, Rajesh established Rangeela Engi Tech to provide quality solutions to Gujarat's industries.",
    image:
      "https://aliceblue-shark-869963.hostingersite.com/About/RajeshRangeela.webp",
  },
  {
    name: "Priya Sharma",
    position: "Technical Director",
    description:
      "A Mechanical engineer specializing in fluid dynamics, Priya leads our technical team and ensures highest engineering standards.",
    image:
      "https://aliceblue-shark-869963.hostingersite.com/About/RajeshRangeela.webp",
  },
  {
    name: "Vikram Patel",
    position: "Head of Operations",
    description:
      "Oversees logistics, inventory, and customer service to ensure seamless operations and timely deliveries to our clients.",
    image:
      "https://aliceblue-shark-869963.hostingersite.com/About/RajeshRangeela.webp",
  },
];

export default function AboutUs() {
  const [years, setYears] = useState(0);
  const [brands, setBrands] = useState(0);
  const [clients, setClients] = useState(0);

  useEffect(() => {
    const animateCount = (setter, target, duration = 3000) => {
      let start = 0;
      const increment = target / (duration / 30);
      const counter = setInterval(() => {
        start += increment;
        if (start >= target) {
          setter(target);
          clearInterval(counter);
        } else {
          setter(Math.floor(start));
        }
      }, 30);
    };

    animateCount(setYears, 19, 3000);
    animateCount(setBrands, 50, 3200);
    animateCount(setClients, 1000, 3500);
  }, []);

  return (
    <motion.main
      className="bg-white"
      variants={fadeUp}
      initial="hidden"
      animate="visible"
    >
      {/* ================= HERO ================= */}
      <section className="relative h-[420px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://aliceblue-shark-869963.hostingersite.com/About/AboutRangeelaEngiTech.webp)",
          }}
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-white text-4xl md:text-5xl font-extrabold">
            About Rangeela Engi Tech
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-white/90">
            Your trusted partner for industrial valve solutions in Gujarat since
            2005
          </p>
        </div>
      </section>

      {/* ================= OUR STORY ================= */}
      <motion.section
        className="py-24 bg-white"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-semibold mb-6">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded in 2005, Rangeela Engi Tech has grown from a small trading
              company to become the authorized sole distributor for various
              leading brands of valves in Gujarat.
            </p>
            <p className="text-gray-600 leading-relaxed mb-12">
              Today, we offer a comprehensive selection of high-quality valves,
              rare industrial equipment, and imported instruments.
            </p>

            <div className="flex gap-16">
              <div>
                <h3 className="text-5xl font-bold text-[#E4572E]">{years}+</h3>
                <p className="mt-2 text-gray-600 font-medium">
                  Years in Business
                </p>
              </div>
              <div>
                <h3 className="text-5xl font-bold text-[#E4572E]">{brands}+</h3>
                <p className="mt-2 text-gray-600 font-medium">
                  Brands Represented
                </p>
              </div>
              <div>
                <h3 className="text-5xl font-bold text-[#E4572E]">
                  {clients.toLocaleString()}+
                </h3>
                <p className="mt-2 text-gray-600 font-medium">
                  Satisfied Clients
                </p>
              </div>
            </div>
          </div>

          <img
            src="https://aliceblue-shark-869963.hostingersite.com/About/OurStory.webp"
            alt="Our Story"
            className="rounded-2xl shadow-xl w-full object-cover"
          />
        </div>
      </motion.section>

      {/* ================= FEATURES ================= */}
      <motion.section
        className="py-16 bg-gray-50"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center min-h-[320px]"
            >
              <div className="mb-4 text-[#D9532B] text-4xl">
                <i className={feature.iconClass}></i>
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ================= LEADERS ================= */}
      <motion.section
        className="py-16 bg-white"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">
            Our <span className="text-[#D9532B]">Leadership</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {leaders.map((leader, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-white rounded-xl shadow-md p-6 text-center"
              >
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4"
                />
                <h3 className="font-semibold">{leader.name}</h3>
                <p className="text-[#D9532B]">{leader.position}</p>
                <p className="text-gray-600 text-sm mt-2">
                  {leader.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ================= CERTIFICATIONS ================= */}
      <motion.section
        className="bg-white py-20"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center text-3xl md:text-4xl font-bold mb-14">
            <span className="text-gray-900">Certifications & </span>
            <span className="text-orange-500">Partnerships</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* CARD 1 */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-md p-6 flex gap-5 items-start hover:shadow-lg transition"
            >
              <img
                src="https://aliceblue-shark-869963.hostingersite.com/About/ISO90012015Certified.webp"
                alt="ISO 9001"
                className="w-16 h-16 object-contain"
              />
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  ISO 9001:2015 Certified
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Our quality management system meets international standards
                  for consistency and customer satisfaction.
                </p>
              </div>
            </motion.div>

            {/* CARD 2 */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-md p-6 flex gap-5 items-start hover:shadow-lg transition"
            >
              <img
                src="https://aliceblue-shark-869963.hostingersite.com/About/APILicensedDistributor.webp"
                alt="API Distributor"
                className="w-16 h-16 object-contain"
              />
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  API Licensed Distributor
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Authorized distributor for API-certified valves meeting
                  petroleum industry standards.
                </p>
              </div>
            </motion.div>

            {/* CARD 3 */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-md p-6 flex gap-5 items-start hover:shadow-lg transition"
            >
              <img
                src="https://aliceblue-shark-869963.hostingersite.com/About/MSMERegistered.webp"
                alt="MSME Registered"
                className="w-16 h-16 object-contain"
              />
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  MSME Registered
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Recognized by the Ministry of Micro, Small & Medium
                  Enterprises, Government of India.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ================= CONTACT ================= */}
      <section id="contact-section">
        <Contact />
      </section>
    </motion.main>
  );
}
