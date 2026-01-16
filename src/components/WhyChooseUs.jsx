import React, { useState, useEffect, useRef } from "react";
import {
  BadgeCheck,
  Settings,
  Factory,
  Truck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const features = [
  {
    icon: <BadgeCheck size={40} />,
    title: "Authorized Distributor",
    desc: "Official partner for leading valve brands in Gujarat",
  },
  {
    icon: <Settings size={40} />,
    title: "Comprehensive Solutions",
    desc: "Wide range of valves and industrial equipment",
  },
  {
    icon: <Factory size={40} />,
    title: "Industry Expertise",
    desc: "Specialized knowledge for your sector",
  },
  {
    icon: <Truck size={40} />,
    title: "Reliable Supply",
    desc: "Consistent inventory and timely delivery",
  },
];

const WhyChooseUs = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const intervalRef = useRef(null);

  // Auto-play functionality
  const startAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % features.length);
    }, 2000); // 2 seconds
  };

  const stopAutoPlay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (!isHovering) {
      startAutoPlay();
    }

    return () => {
      stopAutoPlay();
    };
  }, [isHovering]);

  const goToNext = () => {
    stopAutoPlay();
    setActiveIndex((prev) => (prev + 1) % features.length);
    if (!isHovering) {
      startAutoPlay();
    }
  };

  const goToPrev = () => {
    stopAutoPlay();
    setActiveIndex((prev) => (prev - 1 + features.length) % features.length);
    if (!isHovering) {
      startAutoPlay();
    }
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
    stopAutoPlay();
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose{" "}
            <span className="text-[#D34A34]">Rangeela Engi Tech</span>
          </h2>
        </div>

        {/* Mobile View - Carousel */}
        <div
          className="lg:hidden"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="relative">
            {/* Card with fast animation */}
            <div className="bg-white p-8 rounded-lg shadow-lg transition-all duration-200 transform">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full bg-orange-600 text-white flex items-center justify-center transition-transform duration-200">
                  {features[activeIndex].icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-orange-600 mb-4 text-center transition-colors duration-200">
                {features[activeIndex].title}
              </h3>
              <p className="text-gray-600 text-base text-center leading-relaxed">
                {features[activeIndex].desc}
              </p>
            </div>

            {/* Arrows only - no dots */}
            <div className="flex justify-center gap-16 mt-8">
              <button
                onClick={goToPrev}
                className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-red-600 hover:bg-red-600 hover:text-white active:scale-95 transition-all duration-150"
              >
                <ChevronLeft size={24} />
              </button>

              <button
                onClick={goToNext}
                className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-red-600 hover:bg-red-600 hover:text-white active:scale-95 transition-all duration-150"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop View - Grid */}
        <div
          className="hidden lg:block"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="relative">
            {/* Cards Grid */}
            <div
              className="grid gap-[30px]"
              style={{
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              }}
            >
              {features.map((item, index) => (
                <div
                  key={index}
                  className={`bg-white p-8 rounded-lg shadow-lg transition-all duration-200 ${
                    activeIndex === index
                      ? "shadow-xl scale-[1.02] border-t-2 border-red-600"
                      : "hover:shadow-xl"
                  }`}
                  onClick={() => {
                    stopAutoPlay();
                    setActiveIndex(index);
                    if (!isHovering) {
                      startAutoPlay();
                    }
                  }}
                >
                  {/* Icon */}
                  <div className="flex justify-center mb-6">
                    <div
                      className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 ${
                        activeIndex === index
                          ? "bg-[#D34A34] text-white scale-105"
                          : "bg-red-50 text-[#D34A34]"
                      }`}
                    >
                      {item.icon}
                    </div>
                  </div>

                  {/* Title */}
                  <h3
                    className={`text-xl font-bold mb-4 text-center transition-colors duration-150 ${
                      activeIndex === index ? "text-[#D34A34]" : "text-gray-900"
                    }`}
                  >
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-base text-center leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop Navigation Arrows - Always visible */}
            <div className="absolute top-1/2 left-0 right-0 transform -translate-y-1/2 flex justify-between px-4">
              <button
                onClick={goToPrev}
                className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-red-600 hover:bg-red-600 hover:text-white active:scale-95 transition-all duration-150"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={goToNext}
                className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-red-600 hover:bg-red-600 hover:text-white active:scale-95 transition-all duration-150"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
