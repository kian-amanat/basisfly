import React from "react";
import { ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full bg-white border-b">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between px-6 py-5">
        {/* Logo */}
        <img
          src="/assets/logo.png"
          alt="Gato logo"
          className="w-28 object-contain mr-4 ml-4"
        />

        {/* Nav links */}
        <nav className="flex-1 flex items-center justify-center gap-6 text-gray-700 text-sm mr-16">
          {[
            "درباره ما",
            "راهنمای سفر",
            "خدمات ویزا",
            "تورهای گردشگران",
            "تورهای نمایشگاهی",
            "تورهای مناسبتی",
          ].map((item, index) => (
            <a
              key={index}
              href="#"
              className="flex items-center gap-1 hover:text-gato-blue"
            >
              {item} <ChevronDown className="w-4 h-4" />
            </a>
          ))}

          {/* Buttons stay in the same place in the DOM but are pushed to the right */}
          <div className="flex items-center gap-3 ml-auto mr-4">
            <button className="bg-white text-gray-700 border border-gray-300 px-4 py-2 rounded-2xl text-sm hover:bg-gray-100">
              021-1234
            </button>
            <button className="bg-gato-teal text-white px-4 py-2 rounded-2xl text-sm hover:bg-gato-teal/90">
              تماس
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
