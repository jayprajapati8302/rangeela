import React, { useState } from "react";
import { Link } from "react-router-dom";

const tabs = [
  {
    id: "heavy",
    label: "Heavy Industries",
    title: "Solutions for Heavy Industries",
    desc: "We provide robust valve solutions for heavy industrial applications including mining, construction equipment, and heavy machinery manufacturing.",
  },
  {
    id: "petro",
    label: "Petrochemical",
    title: "Petrochemical Industry Solutions",
    desc: "Specialized valves and equipment designed to withstand the demanding conditions of petrochemical processing and refining.",
  },
  {
    id: "psu",
    label: "PSUs",
    title: "Public Sector Unit Supplies",
    desc: "Reliable valve solutions for government and public sector undertakings with strict quality and compliance requirements.",
  },
  {
    id: "marine",
    label: "Marine",
    title: "Marine Equipment Solutions",
    desc: "Corrosion-resistant valves and specialized marine equipment for shipbuilding and offshore applications.",
  },
];

const IndustriesWeServe = () => {
  const [activeTab, setActiveTab] = useState("heavy");
  const activeContent = tabs.find((tab) => tab.id === activeTab);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-center mb-[60px] text-[2.8rem] font-bold text-secondary font-heading">
          Industries <span className="text-[#D34A34]">We Serve</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-14">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium border transition-all duration-300
                ${
                  activeTab === tab.id
                    ? "bg-[#D34A34] text-white border-[#D34A34] shadow-md"
                    : "bg-white text-gray-600 border-gray-300 hover:border-[#D34A34] hover:text-[#D34A34]"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl px-10 py-12 text-left transition-all duration-300">
          <h3 className="text-2xl font-bold mb-4">{activeContent.title}</h3>

          <p className="text-gray-600 leading-relaxed max-w-3xl mb-8">
            {activeContent.desc}
          </p>

          <Link to="/industries">
            <button className="px-8 py-3 rounded-full border border-[#D34A34] text-[#D34A34] font-semibold tracking-wide transition-all duration-300 hover:bg-[#D34A34] hover:text-white">
              LEARN MORE
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default IndustriesWeServe;
