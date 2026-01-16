import React from "react";

const products = [
  {
    title: "Ball Valves",
    img: "https://aliceblue-shark-869963.hostingersite.com/Products/BallValves.webp",
  },
  {
    title: "Check Valves",
    img: "https://aliceblue-shark-869963.hostingersite.com/Products/CheckValves.webp",
  },
  {
    title: "Gas Valves",
    img: "https://aliceblue-shark-869963.hostingersite.com/Products/GasValves.webp",
  },
  {
    title: "Stainless Steel Valves",
    img: "https://aliceblue-shark-869963.hostingersite.com/Home/StainlessSteelValves.webp",
  },
  {
    title: "Air Vent Valves",
    img: "https://aliceblue-shark-869963.hostingersite.com/Home/AirVentValves.webp",
  },
  {
    title: "Three-Way Ball Valves",
    img: "https://aliceblue-shark-869963.hostingersite.com/Home/Three-WayBallValves.webp",
  },
];

const ProductRange = () => {
  return (
    <section className="py-16 bg-white">
      {/* Heading */}
      <h2 className="text-center text-4xl font-bold mb-12">
        Our <span className="text-[#D34A34]">Product Range</span>
      </h2>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((item, index) => (
          <div
            key={index}
            className="group relative rounded-xl overflow-hidden shadow-lg"
          >
            {/* Image (NO animation) */}
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-64 object-cover"
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

            {/* TEXT ONLY animation */}
            <h3
              className="
                absolute bottom-4 left-4
                text-white text-xl font-semibold
                transition-all duration-300 ease-out
                group-hover:text-orange-500
                group-hover:-translate-y-2
                group-hover:tracking-wide
              "
            >
              {item.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductRange;
