import React from "react";
import { ArrowUp } from "lucide-react";
import { FilterType } from "@/types/product";

interface EmptyStateProps {
  filter: FilterType;
}

export function EmptyState({ filter }: EmptyStateProps) {
  const messages: Record<FilterType, { headline: string; sub: string; showArrow: boolean }> = {
    all: {
      headline: "Nothing tracked yet.",
      sub: "Add your first product above and start knowing your usage!",
      showArrow: true,
    },
    active: {
      headline: "No active products.",
      sub: "Everything's been used up — or switch to 'All' to see your history.",
      showArrow: false,
    },
    finished: {
      headline: "No finished products yet.",
      sub: "Mark items as finished to see how long they lasted.",
      showArrow: false,
    },
  };

  const { headline, sub, showArrow } = messages[filter];

  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div
        className="text-6xl mb-6 select-none"
        style={{ filter: "grayscale(0.2)" }}
      >
        🛒
      </div>
      <h3
        className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-3"
        style={{ fontFamily: "'Archivo Black', sans-serif" }}
      >
        {headline}
      </h3>
      <p
        className="text-lg text-gray-600 max-w-sm"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {sub}
      </p>
      {showArrow && (
        <div className="mt-8 flex flex-col items-center gap-2 animate-bounce">
          <span
            className="text-sm font-bold text-[#2D6A2D] uppercase tracking-widest"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Add up there ↑
          </span>
          <ArrowUp size={28} color="#2D6A2D" strokeWidth={2.5} />
        </div>
      )}
    </div>
  );
}
