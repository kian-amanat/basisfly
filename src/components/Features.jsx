import React from "react";
import { Plane, Globe, Briefcase, MessageCircle } from "lucide-react";

const features = [
  {
    icon: <Plane className="w-8 h-8 text-gato-teal" />,
    title: "پکیج‌های تور متنوع",
    text: "از سفرهای داخلی تا خارجی، انتخاب‌های گوناگون برای هر سلیقه.",
  },
  {
    icon: <Globe className="w-8 h-8 text-gato-teal" />,
    title: "رزرو آنلاین سریع",
    text: "فرآیند رزرو سریع و آسان برای صرفه‌جویی در زمان شما.",
  },
  {
    icon: <Briefcase className="w-8 h-8 text-gato-teal" />,
    title: "خدمات جامع ویزا",
    text: "همه مراحل ویزا را با مشاوره دقیق و پشتیبانی حرفه‌ای طی کنید.",
  },
  {
    icon: <MessageCircle className="w-8 h-8 text-gato-teal" />,
    title: "مشاوره رایگان سفر",
    text: "کارشناسان ما آماده‌اند تا بهترین برنامه سفر را پیشنهاد دهند.",
  },
];

export default function Features() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-[1280px] mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
        {features.map((f, i) => (
          <div key={i} className="flex flex-col items-center space-y-3">
            {f.icon}
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
