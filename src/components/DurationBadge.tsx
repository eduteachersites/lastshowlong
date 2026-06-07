import React from "react";
import { calculateDuration } from "@/hooks/use-products";

interface DurationBadgeProps {
  purchaseDate: string;
  ranOutDate?: string;
  onEdit?: () => void;
  animate?: boolean;
}

export function DurationBadge({
  purchaseDate,
  ranOutDate,
  onEdit,
  animate = false,
}: DurationBadgeProps) {
  if (!ranOutDate) {
    // Still going badge
    return (
      <span
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-bold uppercase tracking-wider"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          backgroundColor: "#A8E63D",
          border: "2px solid #1A1A1A",
          boxShadow: "2px 2px 0px #1A1A1A",
          color: "#1A1A1A",
          letterSpacing: "0.08em",
        }}
      >
        <span
          className="inline-block w-2 h-2 rounded-full"
          style={{ backgroundColor: "#2D6A2D" }}
        />
        Still Going!
      </span>
    );
  }

  const days = calculateDuration(purchaseDate, ranOutDate);
  const label = days === 1 ? "1 Day" : `${days} Days`;

  return (
    <button
      onClick={onEdit}
      title="Tap to edit ran-out date"
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-bold uppercase tracking-wider cursor-pointer transition-all hover:scale-105 ${
        animate ? "animate-stamp-bounce" : ""
      }`}
      style={{
        fontFamily: "'Archivo Black', sans-serif",
        backgroundColor: "#2D6A2D",
        border: "2px solid #1A1A1A",
        boxShadow: "2px 2px 0px #1A1A1A",
        color: "#A8E63D",
        letterSpacing: "0.08em",
      }}
    >
      <span>⏱</span>
      Lasted {label}
    </button>
  );
}
