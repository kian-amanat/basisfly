import React from "react";

export default function PromoBanner() {
  return (
    <section className="w-full py-6">
      <div className="w-full">
        <img
          src="/assets/promo-eiffel.png"
          alt="promo"
          className="w-full h-[360px] md:h-[290px] object-cover"
        />
      </div>
    </section>
  );
}
