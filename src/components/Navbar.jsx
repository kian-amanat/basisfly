import React from "react";

export default function Navbar() {
  return (
    <div className="w-full bg-[#0E0C31] text-white text-sm">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between h-12 px-6">
        {/* Left: social icons */}
        <div className="flex items-center gap-3">
          <button className="w-8 h-8 bg-white/10 rounded-md flex items-center justify-center">I</button>
          <button className="w-8 h-8 bg-white/10 rounded-md flex items-center justify-center">W</button>
        </div>

        {/* Center text */}
        <div className="hidden sm:block">گاتو — سفر هوشمند</div>

        {/* Right: contact */}
        <div className="flex items-center gap-4">
          <span className="text-gato-teal font-medium">031-36166</span>
          <span className="text-gray-300">|</span>
          <a href="#" className="hover:text-gato-teal">ورود / ثبت‌نام</a>
        </div>
      </div>
    </div>
  );
}
