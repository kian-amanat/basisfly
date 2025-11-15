import React from "react";
import { Search } from "lucide-react";

export default function Filter() {
  return (
    <div className="backdrop-blur-xl bg-white/80 shadow-lg rounded-3xl p-6 w-full max-w-[900px]">
      {/* Filter top buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-4 text-sm font-medium">
        <button className="px-4 py-2 rounded-full bg-gato-teal text-white">
          بلیط پرواز
        </button>
        <button className="px-4 py-2 rounded-full bg-white border">
          تور
        </button>
        <button className="px-4 py-2 rounded-full bg-white border">
          هتل
        </button>
        <button className="px-4 py-2 rounded-full bg-white border">
          بیمه
        </button>
        <button className="px-4 py-2 rounded-full bg-white border">
          ویزا
        </button>
      </div>

      {/* Search inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-sm">
        <input
          type="text"
          placeholder="مبدا"
          className="rounded-xl border border-gray-300 px-3 py-2 text-right placeholder-gray-500"
        />
        <input
          type="text"
          placeholder="مقصد"
          className="rounded-xl border border-gray-300 px-3 py-2 text-right placeholder-gray-500"
        />
        <input
          type="date"
          className="rounded-xl border border-gray-300 px-3 py-2 text-gray-600"
        />
        <input
          type="date"
          className="rounded-xl border border-gray-300 px-3 py-2 text-gray-600"
        />
        <select className="rounded-xl border border-gray-300 px-3 py-2 text-right">
          <option>رفت و برگشت</option>
          <option>یک‌طرفه</option>
        </select>
        <button className="flex items-center justify-center gap-2 bg-orange-500 text-white rounded-xl px-4 py-2">
          <Search size={16} />
          جستجو
        </button>
      </div>
    </div>
  );
}
