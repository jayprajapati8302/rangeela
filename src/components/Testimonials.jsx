import React, { useState, useEffect } from "react";

const testimonials = [
  {
    text: "The technical expertise of Rangeela's team helped us select the perfect valve solution for our marine application.",
    name: "Vikram Singh",
    role: "Chief Engineer, Maritime Solutions Ltd.",
  },
  {
    text: "Rangeela Engi Tech delivered high-quality valves with excellent technical support throughout the project.",
    name: "Amit Patel",
    role: "Operations Head, PetroChem India",
  },
  {
    text: "Their product knowledge and timely delivery made them a reliable partner for our industrial needs.",
    name: "Rahul Mehta",
    role: "Plant Manager, Heavy Industries Co.",
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  // 🔥 AUTO PLAY every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 2000); // ⏱ 2 seconds

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setActive((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActive((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-[2.8rem] font-bold mb-20 text-gray-900">
          What Our <span className="text-[#D34A34]">Clients Say</span>
        </h2>

        <p className="text-lg italic text-gray-800 max-w-3xl mx-auto leading-relaxed mb-10">
          “{testimonials[active].text}”
        </p>

        <h4 className="font-bold text-lg text-gray-900">
          {testimonials[active].name}
        </h4>

        <p className="text-sm text-[#D34A34] mt-1 mb-12">
          {testimonials[active].role}
        </p>

        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prevSlide}
            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#D34A34]"
          >
            ‹
          </button>

          <div className="flex gap-3">
            {testimonials.map((_, index) => (
              <span
                key={index}
                onClick={() => setActive(index)}
                className={`w-3 h-3 rounded-full cursor-pointer border ${
                  active === index
                    ? "bg-[#D34A34] border-[#D34A34]"
                    : "bg-white border-gray-400"
                }`}
              ></span>
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#D34A34]"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
