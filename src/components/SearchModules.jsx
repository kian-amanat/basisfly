import React from "react";

const modules = ["بیمه","ویزا","پرواز","هتل","تور داخلی","تور خارجی"];

export default function SearchModules(){
  return (
    <section className="mt-12 bg-white py-8">
      <div className="text-right max-w-[1280px] mx-auto px-6">
        <h2 className="text-xl font-semibold mb-4">جستجو و ماژول‌ها</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {modules.map((m) => (
            <div key={m} className="p-4 border rounded-xl text-right">
              <div className="font-medium">{m}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
