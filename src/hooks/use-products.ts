import { useState, useEffect, useCallback } from "react";
import { Product } from "@/types/product";

const STORAGE_KEY = "lasts-how-long-products";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  const addProduct = useCallback((product: Omit<Product, "id" | "createdAt">) => {
    const newProduct: Product = {
      ...product,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  }, []);

  const updateProduct = useCallback((id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const markAsFinished = useCallback((id: string, ranOutDate: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ranOutDate } : p))
    );
  }, []);

  return { products, addProduct, updateProduct, deleteProduct, markAsFinished };
}

export function calculateDuration(purchaseDate: string, ranOutDate: string): number {
  const start = new Date(purchaseDate);
  const end = new Date(ranOutDate);
  const diffMs = end.getTime() - start.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}
