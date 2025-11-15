import React from "react";

const services = [
  {title:"تورهای گردشگران", desc:"تورهای برتر برای تجربه‌های بی‌نظیر"},
  {title:"تور های نمایشگاهی", desc:"پکیج‌های نمایشگاهی سازمان‌یافته"},
  {title:"تور های مناسبتی", desc:"تورهای مختص مناسبت‌ها"},
  {title:"خدمات ویزا", desc:"مشاوره و انجام مراحل ویزا"}
];

export default function Services(){
  return (
    <section className="mt-12">
      <div className="max-w-[1280px] mx-auto px-6 text-right">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(s => (
            <div key={s.title} className="p-6 border rounded-xl">
              <h3 className="font-medium text-[#0E0C31]">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
