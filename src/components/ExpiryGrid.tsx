import React, { useState } from "react";
import { ExpiryItem, ExpiryFilterType } from "@/types/product";
import { ExpiryCard } from "@/components/ExpiryCard";
import { daysUntilExpiry } from "@/hooks/use-expiry-items";

interface ExpiryGridProps {
  items: ExpiryItem[];
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<ExpiryItem>) => void;
  newlyAddedId?: string;
}

export function ExpiryGrid({ items, onDelete, onUpdate, newlyAddedId }: ExpiryGridProps) {
  const [filter, setFilter] = useState<ExpiryFilterType>("all");

  const filtered = items.filter((item) => {
    const days = daysUntilExpiry(item.expiryDate);
    if (filter === "expired") return days < 0;
    if (filter === "expiring-soon") return days >= 0 && days <= 30;
    if (filter === "valid") return days > 30;
    return true;
  });

  const expiredCount = items.filter((i) => daysUntilExpiry(i.expiryDate) < 0).length;
  const soonCount = items.filter(
    (i) => daysUntilExpiry(i.expiryDate) >= 0 && daysUntilExpiry(i.expiryDate) <= 30
  ).length;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6">
        <div
          className="text-center"
          style={{ fontFamily: "'Archivo Black', sans-serif" }}
        >
          <p className="text-4xl font-bold text-[#1A1A1A] mb-2">Nothing tracked yet.</p>
          <p className="text-xl text-[#2D6A2D] font-bold">
            Add your first expiry date! ↑
          </p>
        </div>
        <p
          className="text-gray-500 text-base max-w-sm text-center"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Track medications, supplements, food, and cosmetics before they expire.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Filter Bar */}
      <div className="flex flex-wrap gap-3 items-center">
        {(
          [
            { key: "all", label: "All" },
            { key: "expired", label: `Expired${expiredCount > 0 ? ` (${expiredCount})` : ""}` },
            { key: "expiring-soon", label: `Expiring Soon${soonCount > 0 ? ` (${soonCount})` : ""}` },
            { key: "valid", label: "Valid" },
          ] as { key: ExpiryFilterType; label: string }[]
        ).map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className="px-4 py-2 text-sm font-bold uppercase tracking-wider transition-all active:scale-95"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              border: "2px solid #1A1A1A",
              backgroundColor: filter === key ? "#2D6A2D" : "#F5F2EB",
              color: filter === key ? "#A8E63D" : "#1A1A1A",
              boxShadow: filter === key ? "3px 3px 0px #1A1A1A" : "2px 2px 0px #1A1A1A",
            }}
          >
            {label}
          </button>
        ))}
        <span
          className="ml-auto text-sm text-gray-500 font-medium"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {filtered.length} item{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div
          className="text-center py-12 text-gray-400 font-bold text-xl"
          style={{ fontFamily: "'Archivo Black', sans-serif" }}
        >
          No items match this filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <ExpiryCard
              key={item.id}
              item={item}
              onDelete={onDelete}
              onUpdate={onUpdate}
              isNew={item.id === newlyAddedId}
            />
          ))}
        </div>
      )}
    </div>
  );
}
