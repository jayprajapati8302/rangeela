import React, { useState } from "react";
import { motion } from "framer-motion"; // ✅ animation import
import Contact from "../components/Contact";

/* ================== ANIMATION VARIANT ================== */
const fadeUp = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

/* ================== PRODUCT DATA ================== */
const products = [
  {
    id: 1,
    name: "Ball Valves",
    category: "Valves",
    description:
      "High-performance ball valves for various industrial applications with excellent shut-off capabilities.",
    materials: "Brass, Stainless Steel, PVC",
    sizes: '1/4" to 12"',
    pressure: "Up to 1000 PSI",
    image:
      "https://aliceblue-shark-869963.hostingersite.com/Products/BallValves.webp",
  },
  {
    id: 2,
    name: "Check Valves",
    category: "Valves",
    description:
      "Prevent backflow in pipelines with our reliable check valve solutions.",
    types: "Swing, Lift, Wafer",
    materials: "Cast Iron, Bronze, SS",
    connection: "Flanged, Threaded",
    image:
      "https://aliceblue-shark-869963.hostingersite.com/Products/CheckValves.webp",
  },
  {
    id: 3,
    name: "Gas Valves",
    category: "Valves",
    description:
      "Specialized valves designed for safe and efficient gas flow control.",
    application: "LPG, CNG, Natural Gas",
    features: "Fire-safe, Leak-proof",
    image:
      "https://aliceblue-shark-869963.hostingersite.com/Products/GasValves.webp",
  },
  {
    id: 4,
    name: "Rare Industrial Equipment",
    category: "Industrial Equipment",
    description: "Specialized machinery and components for heavy industries.",
    categories: "Mining, Oil & Gas, Power",
    features: "Heavy-duty, Custom",
    application: "Processing, Handling",
    image:
      "https://aliceblue-shark-869963.hostingersite.com/Products/RareEquipment.webp",
  },
];

const categories = [
  "All Products",
  "Valves",
  "Industrial Equipment",
  "Imported Instruments",
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All Products");

  // 🔥 SCROLL TO CONTACT
  const scrollToContact = () => {
    const section = document.getElementById("contact-section");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  // ✅ FILTER LOGIC
  const filteredProducts =
    activeCategory === "All Products"
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <motion.main
      className="block"
      variants={fadeUp}
      initial="hidden"
      animate="visible"
    >
      {/* ================= HERO SECTION ================= */}
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[40vh] md:min-h-[45vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1800&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />

        {/* ✅ Animated Text Only */}
        <motion.div
          className="relative z-10 max-w-4xl mx-auto px-6 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Our Products
          </h1>
          <p className="text-sm md:text-base text-gray-200 max-w-2xl mx-auto">
            High-quality industrial valves and equipment for diverse
            applications
          </p>
        </motion.div>
      </section>

      {/* ================= PRODUCTS SECTION ================= */}
      <motion.section
        className="bg-gray-50 py-20 px-4"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full border transition
                ${
                  activeCategory === cat
                    ? "bg-[#D34A34] text-white border-[#D34A34]"
                    : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="max-w-6xl mx-auto space-y-24">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              className="flex justify-center"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
            >
              <ProductCard product={product} onQuoteClick={scrollToContact} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ================= CONTACT ================= */}
      <Contact />
    </motion.main>
  );
}

/* ================= PRODUCT CARD ================= */
function ProductCard({ product, onQuoteClick }) {
  return (
    <motion.div
      className="bg-white max-w-4xl w-full p-10 md:p-14 rounded-xl shadow-lg hover:shadow-xl transition"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-64 h-64 object-contain mx-auto mb-8"
      />

      <h3 className="text-3xl font-bold text-center mb-4">{product.name}</h3>

      <p className="text-gray-600 text-center text-lg mb-8">
        {product.description}
      </p>

      <div className="space-y-2 text-lg text-gray-700">
        {Object.entries(product).map(
          ([key, value]) =>
            !["id", "name", "description", "image", "category"].includes(
              key
            ) && (
              <p key={key}>
                <span className="font-semibold capitalize">{key}:</span> {value}
              </p>
            )
        )}
      </div>

      <div className="text-center mt-12">
        <button
          onClick={onQuoteClick}
          className="bg-[#D34A34] text-white px-12 py-3 rounded-md text-lg hover:bg-[#E8751A] transition"
        >
          REQUEST QUOTE
        </button>
      </div>
    </motion.div>
  );
}
