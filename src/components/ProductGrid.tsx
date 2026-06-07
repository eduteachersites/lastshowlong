import React, { useState, useEffect } from "react";
import { Product, FilterType, SortType } from "@/types/product";
import { ProductCard } from "@/components/ProductCard";
import { FilterBar } from "@/components/FilterBar";
import { EmptyState } from "@/components/EmptyState";

interface ProductGridProps {
  products: Product[];
  onDelete: (id: string) => void;
  onMarkFinished: (id: string, ranOutDate: string) => void;
  onUpdateRanOutDate: (id: string, ranOutDate: string) => void;
  newlyAddedId?: string;
}

export function ProductGrid({
  products,
  onDelete,
  onMarkFinished,
  onUpdateRanOutDate,
  newlyAddedId,
}: ProductGridProps) {
  const [filter, setFilter] = useState<FilterType>("all");
  const [sort, setSort] = useState<SortType>("newest");
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());

  function handleDelete(id: string) {
    setDeletingIds((prev) => new Set([...prev, id]));
    setTimeout(() => {
      onDelete(id);
      setDeletingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 450);
  }

  const counts = {
    all: products.length,
    active: products.filter((p) => !p.ranOutDate).length,
    finished: products.filter((p) => !!p.ranOutDate).length,
  };

  const filtered = products.filter((p) => {
    if (filter === "active") return !p.ranOutDate;
    if (filter === "finished") return !!p.ranOutDate;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (sort === "oldest") return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    if (sort === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Section Header */}
      <div className="flex items-center gap-4">
        <h2
          className="text-2xl md:text-3xl font-bold text-[#1A1A1A] uppercase"
          style={{ fontFamily: "'Archivo Black', sans-serif" }}
        >
          Your Products
        </h2>
        <div
          className="flex items-center justify-center w-9 h-9 font-bold text-base"
          style={{
            fontFamily: "'Archivo Black', sans-serif",
            backgroundColor: "#A8E63D",
            border: "2px solid #1A1A1A",
            color: "#1A1A1A",
          }}
        >
          {counts.all}
        </div>
      </div>

      {/* Filter Bar (only show if there are products) */}
      {products.length > 0 && (
        <FilterBar
          filter={filter}
          sort={sort}
          onFilterChange={setFilter}
          onSortChange={setSort}
          counts={counts}
        />
      )}

      {/* Cards Grid or Empty */}
      {sorted.length === 0 ? (
        <EmptyState filter={filter} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sorted.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={handleDelete}
              onMarkFinished={onMarkFinished}
              onUpdateRanOutDate={onUpdateRanOutDate}
              animateIn={product.id === newlyAddedId}
            />
          ))}
        </div>
      )}
    </div>
  );
}
