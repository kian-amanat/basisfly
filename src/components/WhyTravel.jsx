import React from "react";

const items = [
  { title: "خدمات جامع ویزا", desc: "پشتیبانی کامل در پروسهٔ ویزا و مشاورهٔ تخصصی" },
  { title: "قیمت‌های رقابتی", desc: "پکیج‌های شفاف و قیمت‌گذاری شفاف بدون هزینهٔ مخفی" },
  { title: "رزرو سریع", desc: "رزرو بلیط و هتل با چند کلیک ساده" },
  { title: "پشتیبانی ۲۴/۷", desc: "پاسخگویی سریع از طریق تلفن و چت" },
  { title: "تضمین تجربه سفر", desc: "مجموعه‌ای از تجربه‌های منتخب و تضمین کیفیت" },
];

export default function WhyTravel() {
  return (
    <section className="pt-16 pb-12">

      <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
                {/* left: image collage */}
        <div className="flex justify-center">
          <div className="w-full max-w-lg rounded-2xl overflow-hidden ">
            <img src="/assets/why-image.png" alt="why" className="w-full h-full object-cover" />
          </div>
        </div>
        {/* right: list (RTL) */}
        <div className="text-right space-y-6">
          {/* <h3 className="text-xl font-semibold text-gato-blue">چرا سفر با
 گرشــگران!؟</h3> */}
          {/* <p className="text-sm text-gray-600">پاسخ به نیازهای شما با خدمات حرفه‌ای و پشتیبانی کامل در همه مراحل سفر.</p> */}

          <ul className="space-y-4 mt-4">
            {items.map((it, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  {/* simple check icon */}
                  <span className="inline-block w-10 h-10 rounded-full bg-gato-teal/10 text-gato-teal flex items-center justify-center">
                    ✓
                  </span>
                </div>
                <div>
                  <div className="text-base font-medium text-gato-blue">{it.title}</div>
                  <div className="text-sm text-gray-500">{it.desc}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
