import React from "react";

export default function Articles() {
  const smallItems = [1, 2];

  return (
    <section className="py-16 mt-[100px]">
      <div className="max-w-[1280px] mx-auto px-6 text-right">
        {/* Title */}
        <div className="text-center mb-10">
  <h2 className="text-2xl font-bold mb-2">مقالات گردشگری</h2>
  <p className="text-sm text-gray-500">
    جدیدترین مقالات، راهنماهای سفر و معرفی جاذبه‌ها از متخصصان گردشگری در گاتو
  </p>
</div>

        {/* ---------------- TOP GRID ---------------- */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {/* LARGE LEFT  (takes 2 columns on large screens) */}
          <article className="relative rounded-2xl overflow-hidden lg:col-span-2 h-[240px]">
            <img
              src="/assets/article-large.jpg"
              alt="راهنمای جامع"
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-4 right-4 text-white px-4 py-2 rounded-lg text-base">
              راهنمای جامع انتخاب مقصد سفر
            </div>
          </article>

          {/* SMALL RIGHT 3 ITEMS */}
          {smallItems.map((i) => (
            <article
              key={i}
              className="relative rounded-2xl overflow-hidden h-[240px]"
            >
              <img
                src="/assets/small.jpg"
                alt="راهنما"
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-4 right-4  text-white px-3 py-1 rounded-md text-sm">
                راهنمای سفر
              </div>
            </article>
          ))}
        </div>

        {/* ---------------- BOTTOM GRID (Mirrored) ---------------- */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-[-25px]">
          {/* SMALL RIGHT 3 ITEMS */}
          {smallItems.map((i) => (
            <article
              key={i}
              className="relative rounded-2xl overflow-hidden h-[240px]"
            >
              <img
                src="/assets/small.jpg"
                alt="راهنما"
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-4 right-4 text-white px-3 py-1 rounded-md text-sm">
                راهنمای سفر
              </div>
            </article>
          ))}
          <article className="relative rounded-2xl overflow-hidden lg:col-span-2 h-[240px]">
            <img
              src="/assets/article-large.jpg"
              alt="راهنمای جامع"
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-4 right-4 text-white px-4 py-2 rounded-lg text-base">
              راهنمای جامع انتخاب مقصد سفر
            </div>
          </article>
        </div>

        {/* CTA BUTTON */}
        <div className="flex justify-center mt-5">
          <button className="bg-gato-teal text-white px-8 py-3 rounded-2xl text-sm shadow-sm">
            مشاهده همه مقالات
          </button>
        </div>


      </div>
    </section>
  );
}
