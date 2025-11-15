import React from "react";
import { Calendar, Clock } from "lucide-react";

const popular = new Array(8).fill(0).map((_, i) => ({
  id: i + 1,
  title: "استانبول",
  image: "/assets/small-tour.png",
}));

const deals = new Array(4).fill(0).map((_, i) => ({
  id: i + 1,
  title: "استانبول",
  date: "هفته اول شهریور",
  nights: "3 شب و 4 روز",
  airline: "/assets/pegasus.svg",
  price: "12,000,000 تومان",
  image: "/assets/thumb.png",
}));

export default function PopularTours() {
  return (
    <section className="mt-12 mb-12">
      <div className="max-w-[1280px] mx-auto px-6 text-right">
        {/* Top rounded hero banners (two images) */}
        <div className="flex flex-col gap-6 mb-8">
          <div className="flex gap-6">
            <img src="/assets/hero-banner-1.jpg" alt="banner" className="w-1/2 rounded-lg object-cover h-28 sm:h-40 shadow" />
            <img src="/assets/hero-banner-2.jpg" alt="banner" className="w-1/2 rounded-lg object-cover h-28 sm:h-40 shadow" />
          </div>
        </div>

        {/* Section header and pill */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">تورهای پرطرفدار</h2>
          <button className="hidden sm:inline-block bg-white border text-sm px-3 py-2 rounded-full shadow-sm">همه تور های محبوب</button>
        </div>

        {/* Grid of rounded image tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
          {popular.map((p) => (
            <div key={p.id} className="relative rounded-xl overflow-hidden shadow-lg">
              <img src={p.image} alt={p.title} className="w-full h-40 sm:h-36 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-3 right-3 text-white font-medium text-sm drop-shadow">{p.title}</div>
            </div>
          ))}
        </div>

        {/* Small deal cards (row) */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">تورهای آتی و لحظه آخری</h3>
            <button className="hidden sm:inline-block bg-white border text-sm px-3 py-2 rounded-full shadow-sm">همه تور های آتی</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {deals.map((d) => (
              <div key={d.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-transparent hover:shadow-lg transition">
                <img src={d.image} alt={d.title} className="w-full h-40 object-cover rounded-t-xl" />

                <div className="p-4 text-right">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-800">{d.title}</h4>
                    <img src={d.airline} alt="airline" className="h-6" />
                  </div>

                 <div className="flex flex-col items-start gap-2 text-sm text-gray-500 mb-3 border-t pt-3">

  <div className="flex items-center gap-1">
    <Calendar className="w-4 h-4 text-gray-400" />
    <span>{d.date}</span>
  </div>

  <div className="flex items-center gap-1">
    <Clock className="w-4 h-4 text-gray-400" />
    <span>{d.nights}</span>
  </div>

</div>


                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">قیمت از</div>
                    <div className="text-gato-teal font-bold">{d.price}</div>
                  </div>

                  <button className="mt-4 w-full bg-gato-teal text-white py-2 rounded-md">مشاهده تور</button>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel indicator */}
          <div className="mt-6 flex justify-center">
            <div className="w-40 h-1 bg-gray-200 rounded-full">
              <div className="w-24 h-1 bg-gato-teal rounded-full mx-auto"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
