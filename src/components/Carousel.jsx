import React, { useEffect, useRef, useState } from "react";

export default function Carousel({ items = [], autoplayMs = 4000 }) {
  const [active, setActive] = useState(0);
  const timeoutRef = useRef(null);
  const hoverRef = useRef(false);

  useEffect(() => {
    resetTimeout();
    if (!hoverRef.current && items.length > 1) {
      timeoutRef.current = setTimeout(() => {
        setActive((s) => (s + 1) % items.length);
      }, autoplayMs);
    }
    return () => resetTimeout();
  }, [active, items.length, autoplayMs]);

  const resetTimeout = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  if (!items.length) return null;

  const prev = () => setActive((a) => (a - 1 + items.length) % items.length);
  const next = () => setActive((a) => (a + 1) % items.length);

  const gap = 24;
  const centerWidth = 380;
  const sideWidth = 220;
  const spacing = (centerWidth + sideWidth) / 2 + gap;

  const wrappedDist = (i, activeIndex) => {
    const raw = i - activeIndex;
    const half = Math.floor(items.length / 2);
    return raw > half ? raw - items.length : raw < -half ? raw + items.length : raw;
  };

  return (
    <section
      className="relative w-full py-16"
      onMouseEnter={() => {
        hoverRef.current = true;
        resetTimeout();
      }}
      onMouseLeave={() => {
        hoverRef.current = false;
        timeoutRef.current = setTimeout(() => {
          setActive((s) => (s + 1) % items.length);
        }, autoplayMs);
      }}
    >
      {/* ---------------- FULL BACKGROUND ---------------- */}
      <div className="absolute inset-0 w-full h-[100%]">
        <img
          src="/assets/hero-banner-1.jpg"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* ---------------- CAROUSEL CONTENT ---------------- */}
      <div className="relative max-w-[1380px] mx-auto px-6">
        <div className="relative min-h-[380px] flex items-center justify-center">

          {/* CARDS */}
          <div className="relative mr-[400px] flex items-center justify-center">
            {items.map((it, i) => {
              const dist = wrappedDist(i, active);
              const scale =
                dist === 0 ? 1 : Math.abs(dist) === 1 ? 0.85 : Math.abs(dist) === 2 ? 0.72 : 0.6;
              const translateX = dist * spacing;
              const translateY = dist === 0 ? 0 : 10;
              const width = dist === 0 ? centerWidth : sideWidth;

              return (
                <button
                  key={it.id}
                  onClick={() => setActive(i)}
                  className="absolute top-0 left-1/2 -translate-x-1/2"
                  style={{
                    transform: `translateX(${translateX}px) translateY(${translateY}px) scale(${scale})`,
                    transition: "transform 500ms cubic-bezier(.2,.9,.3,1)",
                    zIndex: 100 - Math.abs(dist),
                  }}
                >
                  {/* UPDATED CARD WITH BACKGROUND IMAGE */}
                  <div
                    className="relative rounded-2xl overflow-hidden shadow-xl bg-cover bg-center"
                    style={{
                      width,
                      backgroundImage: "url('/assets/cards.jpg')",
                    }}
                  >
                    <img
                      src={it.image}
                      className="w-full h-64 object-cover mix-blend-overlay"
                    />

                    <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-md text-sm">
                      {it.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* ---------------- RIGHT OVERLAY ---------------- */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 
                text-right hidden lg:flex flex-row items-center gap-6 mr-[-60px]">
  {/* DOTS (UNCHANGED STYLE) */}
  <div className="flex flex-col gap-2">
    {items.map((_, idx) => (
      <button
        key={idx}
        onClick={() => setActive(idx)}
        className={`w-3 h-3 rounded-full border ${
          idx === active ? "bg-white" : "bg-white/50"
        }`}
      />
    ))}
  </div>
  {/* TEXT */}
  <div className="text-white max-w-[260px]">
    <h3 className="text-xl font-semibold">تفریحات ساحلی</h3>
    <p className="text-white/80 text-sm mt-2 leading-6">
      مجموعه‌ای از بهترین گشت‌ها و تفریحات ساحلی. تجربه‌های خاص برای سفرهای رویایی.
    </p>
  </div>

</div>


     
        </div>

        {/* ---------------- PROGRESS BAR ---------------- */}
        <div className="mt-6 flex justify-center relative">
          <div className="w-48 h-1 bg-white/40 rounded-full relative overflow-hidden">
            <div
              className="h-1 bg-gato-teal rounded-full"
              style={{ width: `${((active + 1) / items.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
