import React from "react";

export function AppHeader() {
  return (
    <header
      className="w-full bg-forest stripe-header border-b-4 border-charcoal"
      style={{ backgroundColor: "#2D6A2D" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-8 md:py-10">
        <div className="flex flex-col gap-1">
          <h1
            className="font-display text-[#A8E63D] leading-none tracking-tight"
            style={{
              fontSize: "clamp(2.5rem, 7vw, 5rem)",
              fontFamily: "'Archivo Black', sans-serif",
              textShadow: "3px 3px 0px rgba(0,0,0,0.3)",
            }}
          >
            LASTS HOW LONG?
          </h1>
          <p
            className="text-[#F5F2EB] text-lg md:text-xl font-medium mt-1"
            style={{ fontFamily: "'Space Grotesk', sans-serif", opacity: 0.85 }}
          >
            Track your household products. Know your usage. Shop smarter.
          </p>
        </div>
      </div>
    </header>
  );
}
