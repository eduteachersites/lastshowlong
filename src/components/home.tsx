import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { AppHeader } from "@/components/AppHeader";
import { Navbar } from "@/components/Navbar";
import { AddProductForm } from "@/components/AddProductForm";
import { ProductGrid } from "@/components/ProductGrid";
import { AddExpiryForm } from "@/components/AddExpiryForm";
import { ExpiryGrid } from "@/components/ExpiryGrid";
import { useProducts } from "@/hooks/use-products";
import { useExpiryItems } from "@/hooks/use-expiry-items";
import { Product, ExpiryItem } from "@/types/product";

type ActiveTab = "duration" | "expiry";

function Home() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("duration");

  // Duration tracker state
  const { products, addProduct, deleteProduct, markAsFinished, updateProduct } = useProducts();
  const [newlyAddedId, setNewlyAddedId] = useState<string | undefined>(undefined);
  const gridRef = useRef<HTMLDivElement>(null);

  // Expiry tracker state
  const { items, addItem, deleteItem, updateItem } = useExpiryItems();
  const [newlyAddedExpiryId, setNewlyAddedExpiryId] = useState<string | undefined>(undefined);
  const expiryGridRef = useRef<HTMLDivElement>(null);

  function handleAdd(productData: Omit<Product, "id" | "createdAt">) {
    const newProduct = addProduct(productData);
    setNewlyAddedId(newProduct.id);
    setTimeout(() => setNewlyAddedId(undefined), 600);
    setTimeout(() => {
      gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  }

  function handleUpdateRanOutDate(id: string, ranOutDate: string) {
    updateProduct(id, { ranOutDate });
  }

  function handleAddExpiry(itemData: Omit<ExpiryItem, "id" | "createdAt">) {
    const newItem = addItem(itemData);
    setNewlyAddedExpiryId(newItem.id);
    setTimeout(() => setNewlyAddedExpiryId(undefined), 600);
    setTimeout(() => {
      expiryGridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  }

  const tabs: { key: ActiveTab; label: string; emoji: string }[] = [
    { key: "duration", label: "Product Duration", emoji: "⏱" },
    { key: "expiry", label: "Product Expiry", emoji: "📅" },
  ];

  return (
    <div
      className="min-h-screen dot-grid"
      style={{
        backgroundColor: "#F5F2EB",
        fontFamily: "'Space Grotesk', sans-serif",
      }}
    >
      <AppHeader />
      <Navbar />

      {/* Tab Bar */}
      <div
        className="sticky top-0 z-10"
        style={{ borderBottom: "3px solid #1A1A1A", backgroundColor: "#F5F2EB" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className="relative px-6 py-4 font-bold uppercase tracking-widest text-sm transition-all"
                style={{
                  fontFamily: "'Archivo Black', sans-serif",
                  color: activeTab === tab.key ? "#2D6A2D" : "#888",
                  borderBottom: activeTab === tab.key ? "4px solid #2D6A2D" : "4px solid transparent",
                  marginBottom: "-3px",
                  background: "transparent",
                  letterSpacing: "0.08em",
                }}
              >
                <span className="mr-2">{tab.emoji}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-12">
        {activeTab === "duration" ? (
          <>
            {/* Add Product Form */}
            <section>
              <AddProductForm onAdd={handleAdd} />
            </section>

            {/* Dashed Divider */}
            <div
              className="w-full h-1"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #1A1A1A 0, #1A1A1A 12px, transparent 12px, transparent 20px)",
              }}
            />

            {/* Product Grid */}
            <section ref={gridRef}>
              <ProductGrid
                products={products}
                onDelete={deleteProduct}
                onMarkFinished={markAsFinished}
                onUpdateRanOutDate={handleUpdateRanOutDate}
                newlyAddedId={newlyAddedId}
              />
            </section>
          </>
        ) : (
          <>
            {/* Add Expiry Form */}
            <section>
              <AddExpiryForm onAdd={handleAddExpiry} />
            </section>

            {/* Dashed Divider */}
            <div
              className="w-full h-1"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #1A1A1A 0, #1A1A1A 12px, transparent 12px, transparent 20px)",
              }}
            />

            {/* Expiry Grid */}
            <section ref={expiryGridRef}>
              <ExpiryGrid
                items={items}
                onDelete={deleteItem}
                onUpdate={updateItem}
                newlyAddedId={newlyAddedExpiryId}
              />
            </section>
          </>
        )}

      </main>

      {/* Footer - full width, outside max-w container */}
      <footer
        className="mt-4 bg-[#1A1A1A] pt-10 pb-8 flex flex-col gap-6 px-6"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {/* Top row: "Made with love" tagline */}
        <p className="text-center text-sm text-white">
          Made with <span className="text-red-500">♥</span> in{" "}
          <span className="font-bold text-white">Montague, PEI</span>
        </p>

        {/* Center: Nejo Apps branding */}
        <div className="flex flex-col items-center gap-1">
          <span
            className="text-white leading-none"
            style={{
              fontFamily: "'Bricolage Grotesque', 'Archivo Black', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 900,
              letterSpacing: "-0.02em",
            }}
          >
            Nejo Apps
          </span>
          <span
            className="text-gray-400 text-sm uppercase tracking-[0.18em]"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            from Nejo Studios
          </span>
        </div>

        {/* Copyright */}
        <p
          className="text-center text-sm text-gray-400"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          © 2026 Nejo Studios. All rights reserved.
        </p>

        {/* Bottom row: Privacy/Terms left, Local Storage right */}
        <div className="flex items-center justify-between flex-wrap gap-3 pt-2 border-t border-gray-700">
          <div className="flex items-center gap-4">
            <Link
              to="/privacy"
              className="text-sm font-bold uppercase tracking-wider text-[#A8E63D] hover:text-white transition-colors"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="text-sm font-bold uppercase tracking-wider text-[#A8E63D] hover:text-white transition-colors"
            >
              Terms
            </Link>
          </div>
          <a
            href="https://localstorageapps.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-400 uppercase tracking-widest hover:text-[#A8E63D] transition-colors"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            🔒 Local Storage Apps
          </a>
        </div>
      </footer>
    </div>
  );
}

export default Home;
