import React from "react";
import {
  Cpu,
  Factory,
  Wrench,
  Shield,
  Zap,
  Globe,
  TrendingUp,
  Users,
  Phone,
  Mail,
  Facebook,
  Linkedin,
  Instagram,
} from "lucide-react";

import HeroSection from "../components/HeroSection";
import WhyChooseUs from "../components/WhyChooseUs";
import ProductRange from "../components/ProductRange";
import IndustriesWeServe from "../components/IndustriesWeServe";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";

function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection />
      <WhyChooseUs />
      <ProductRange />
      <IndustriesWeServe />
      <Testimonials />
      <Contact />
    </div>
  );
}

export default Home;
