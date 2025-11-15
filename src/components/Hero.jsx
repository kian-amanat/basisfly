import React from "react";
import Filter from "./Filter";

export default function Hero() {
  return (
    <section className="relative w-full h-[550px]">
      {/* Background image */}
      <img
        src="/assets/hero-bg.png"
        alt="Gato hero background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Centered filter card */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
        <Filter />
      </div>
    </section>
  );
}
