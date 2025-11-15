import React from "react";

const cards = [
  { id: 1, title: "ویزای شنگن", subtitle: "اروپا", image: "/assets/visa-1.jpg" },
  { id: 2, title: "ویزای کانادا", subtitle: "کانادا", image: "/assets/visa-1.jpg" },
  { id: 3, title: "ویزای استرالیا", subtitle: "استرالیا", image: "/assets/visa-1.jpg" },
  { id: 4, title: "ویزای ترکیه", subtitle: "ترکیه", image: "/assets/visa-1.jpg" },
  { id: 5, title: "ویزای امارات", subtitle: "امارت", image: "/assets/visa-1.jpg" },
  { id: 6, title: "ویزای ژاپن", subtitle: "ژاپن", image: "/assets/visa-1.jpg" },
];

export default function VisaCards() {
  return (
    <section className="py-8">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-right">ویزاهای پرتکرار</h4>
          <button className="text-sm border rounded-full px-3 py-1">مشاهده همه</button>
        </div>

        <div className="grid grid-cols-6 gap-4">
          {cards.map((c) => (
            <article
              key={c.id}
              className="w-full aspect-square rounded-2xl shadow-md overflow-hidden relative"
            >
              {/* Image */}
              <img
                src={c.image}
                alt={c.title}
                className="w-full h-full object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40"></div>
              {/* Text overlay */}
              <div className="absolute bottom-3 left-3 right-3 text-right text-white">
                <div className="text-sm font-medium">{c.title}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
