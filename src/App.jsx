import React from "react";

// Main sections
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Hero from "./components/Hero";

// Home sections
import Features from "./components/Features";
import SearchModules from "./components/SearchModules";
import PopularTours from "./components/PopularTours";
import Carousel from "./components/Carousel";
import Articles from "./components/Articles";

// NEW SECTIONS to place between Articles & Footer
import WhyTravel from "./components/WhyTravel";
import PromoBanner from "./components/PromoBanner";
import VisaCards from "./components/VisaCards";
import CTASignup from "./components/CTASignup";

// Footer
import Footer from "./components/Footer";

// Carousel sample data
const sampleItems = [
  { id: 1, title: "ساحل رویایی", image: "/assets/car1.jpg" },
  { id: 2, title: "فوتبال پارک", image: "/assets/car2.jpg" },
  { id: 3, title: "طبیعت سبز", image: "/assets/car3.jpg" },
  { id: 4, title: "دریا و ساحل", image: "/assets/car4.jpg" },
  { id: 5, title: "کوهستان", image: "/assets/car5.jpg" },
];

export default function App() {
  return (
    <div className="font-vazir bg-white text-gray-900">
      
      {/* NAV */}
      <Navbar />
      <Header />

      {/* HERO SECTION */}
      <Hero />

      {/* TOP FEATURES */}
      <Features />

      {/* SEARCH MODULES */}
      {/* <SearchModules /> */}

      {/* POPULAR TOURS */}
      <PopularTours />

      {/* BIG CAROUSEL */}
      <Carousel items={sampleItems} autoplayMs={4500} />

      {/* ARTICLES SECTION */}
      <Articles />

      {/* ---------------- NEW COMPONENTS HERE ---------------- */}
      <WhyTravel />
      <PromoBanner />
      <VisaCards />
      <CTASignup />
      {/* ------------------------------------------------------ */}

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
