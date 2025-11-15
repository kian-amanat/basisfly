import React from "react";

export default function CTASignup() {
  return (
    <section className="py-20">
      <div className="max-w-[1280px] mx-auto px-6">

        {/* GRID: Two Boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* RIGHT BOX – برنامه‌ریزی اختصاصی */}
          <div className="rounded-2xl p-8 text-right">
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              نیاز به برنامه‌ریزی اختصاصی دارید؟
            </h3>

            <p className="text-sm text-gray-600 leading-6 mb-6">
              تیم گاتوگشتان آماده‌ست برای شما یک بستهٔ سفری کامل، دقیق و اختصاصی تهیه کند.
              <br />
              تحلیل مقصد، رزرو هتل، ترانسفر و راهنمای سفر—all in one package.
            </p>

            {/* Buttons */}
            <div className="flex flex-row-reverse gap-4">
              <button className="px-6 py-3 rounded-xl bg-[#1CA7A1] text-white text-sm shadow">
                درخواست پیشنهاد
              </button>

              <button className="px-6 py-3 rounded-xl border border-[#1CA7A1] text-[#1CA7A1] text-sm">
                تماس با پشتیبانی
              </button>
            </div>
          </div>

          {/* LEFT BOX – Newsletter */}
          <div className="rounded-2xl p-8 text-right">
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              از آخرین تورها و تخفیف‌ها باخبر شوید!
            </h3>

            <p className="text-sm text-gray-600 leading-6 mb-6">
              با عضویت در خبرنامه، تخفیف‌های ویژه و تورهای لحظه آخری برای شما ارسال می‌شود.
            </p>

            {/* INPUT + BUTTONS EXACT LIKE FIGMA */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">

              {/* INPUT */}
              <input
                type="email"
                placeholder="ایمیل خود را وارد کنید"
                className="col-span-2 border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1CA7A1]"
              />

              {/* CODE BOX */}
              <input
                type="text"
                placeholder="کد امنیتی"
                className="border border-gray-300 rounded-xl px-4 py-3 text-sm"
              />

            </div>

            {/* SUBSCRIBE BUTTON */}
            <button className="w-full bg-[#1CA7A1] text-white py-3 rounded-xl shadow text-sm">
              عضویت در خبرنامه
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
