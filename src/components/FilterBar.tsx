import React from "react";
import { FilterType, SortType } from "@/types/product";

interface FilterBarProps {
  filter: FilterType;
  sort: SortType;
  onFilterChange: (filter: FilterType) => void;
  onSortChange: (sort: SortType) => void;
  counts: { all: number; active: number; finished: number };
}

export function FilterBar({
  filter,
  sort,
  onFilterChange,
  onSortChange,
  counts,
}: FilterBarProps) {
  const filters: { key: FilterType; label: string; count: number }[] = [
    { key: "all", label: "All", count: counts.all },
    { key: "active", label: "Still Going", count: counts.active },
    { key: "finished", label: "Finished", count: counts.finished },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      {/* Filter Buttons */}
      <div className="flex gap-2 flex-wrap">
        {filters.map(({ key, label, count }) => (
          <button
            key={key}
            onClick={() => onFilterChange(key)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-bold uppercase tracking-wide transition-all active:scale-[0.96]"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              border: "2px solid #1A1A1A",
              boxShadow:
                filter === key ? "3px 3px 0px #1A1A1A" : "2px 2px 0px transparent",
              backgroundColor: filter === key ? "#A8E63D" : "white",
              color: "#1A1A1A",
              transform: filter === key ? "translate(-1px, -1px)" : "none",
            }}
          >
            {label}
            <span
              className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold rounded-full"
              style={{
                backgroundColor: filter === key ? "#2D6A2D" : "#E5E5E5",
                color: filter === key ? "#A8E63D" : "#1A1A1A",
              }}
            >
              {count}
            </span>
          </button>
        ))}
      </div>

      {/* Sort Select */}
      <div className="flex items-center gap-2">
        <span
          className="text-xs font-bold uppercase tracking-widest text-gray-500"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Sort:
        </span>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortType)}
          className="px-3 py-2 text-sm font-medium text-[#1A1A1A] bg-white cursor-pointer outline-none"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            border: "2px solid #1A1A1A",
            boxShadow: "2px 2px 0px #1A1A1A",
          }}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>
    </div>
  );
}
