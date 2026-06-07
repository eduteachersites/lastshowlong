import React, { useState } from "react";
import { Plus, Package } from "lucide-react";
import { Product, ProductUnit } from "@/types/product";

const UNITS: ProductUnit[] = [
  "each",
  "rolls",
  "count",
  "oz",
  "fl oz",
  "lbs",
  "kg",
  "g",
  "ml",
  "L",
  "packs",
  "bottles",
  "bags",
  "boxes",
  "cans",
  "tubes",
  "pills",
  "tablets",
];

interface AddProductFormProps {
  onAdd: (product: Omit<Product, "id" | "createdAt">) => void;
}

interface FormErrors {
  name?: string;
  quantity?: string;
  purchaseDate?: string;
  ranOutDate?: string;
  totalPrice?: string;
}

export function AddProductForm({ onAdd }: AddProductFormProps) {
  const today = new Date().toISOString().split("T")[0];

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState<string>("1");
  const [unit, setUnit] = useState<ProductUnit>("rolls");
  const [purchaseDate, setPurchaseDate] = useState(today);
  const [ranOutDate, setRanOutDate] = useState("");
  const [totalPrice, setTotalPrice] = useState<string>("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!name.trim()) newErrors.name = "Product name is required";
    if (!quantity || isNaN(Number(quantity)) || Number(quantity) <= 0)
      newErrors.quantity = "Enter a valid quantity";
    if (!purchaseDate) newErrors.purchaseDate = "Purchase date is required";
    if (ranOutDate && purchaseDate && new Date(ranOutDate) < new Date(purchaseDate)) {
      newErrors.ranOutDate = "Ran out date must be after purchase date";
    }
    if (totalPrice !== "" && (isNaN(Number(totalPrice)) || Number(totalPrice) < 0)) {
      newErrors.totalPrice = "Enter a valid price";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setTimeout(() => {
      onAdd({
        name: name.trim(),
        quantity: Number(quantity),
        unit,
        purchaseDate,
        ranOutDate: ranOutDate || undefined,
        totalPrice: totalPrice !== "" ? Number(totalPrice) : undefined,
      });
      setName("");
      setQuantity("1");
      setUnit("rolls");
      setPurchaseDate(today);
      setRanOutDate("");
      setTotalPrice("");
      setErrors({});
      setSubmitting(false);
    }, 150);
  }

  return (
    <div
      className="bg-white border-3 border-[#1A1A1A] shadow-brutal rounded-none"
      style={{
        border: "3px solid #1A1A1A",
        boxShadow: "6px 6px 0px #1A1A1A",
      }}
    >
      {/* Form Header */}
      <div
        className="px-6 py-4 border-b-3 flex items-center gap-3"
        style={{
          borderBottom: "3px solid #1A1A1A",
          backgroundColor: "#A8E63D",
        }}
      >
        <Package size={24} color="#1A1A1A" strokeWidth={2.5} />
        <h2
          className="text-xl font-bold text-[#1A1A1A] uppercase tracking-wide"
          style={{ fontFamily: "'Archivo Black', sans-serif" }}
        >
          Add New Product
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="p-6" noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Product Name */}
          <div className="md:col-span-2">
            <label
              className="block text-sm font-bold text-[#1A1A1A] uppercase tracking-widest mb-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Product Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="e.g. Toilet Paper, Shampoo, Coffee..."
              className={`w-full px-4 py-3 text-[#1A1A1A] bg-[#F5F2EB] font-medium text-base outline-none transition-all ${
                errors.name
                  ? "border-3 border-red-500"
                  : "border-2 border-[#1A1A1A] focus:border-[#2D6A2D] focus:shadow-[2px_2px_0px_#2D6A2D]"
              }`}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                border: errors.name ? "3px solid #ef4444" : "2px solid #1A1A1A",
              }}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600 font-medium">{errors.name}</p>
            )}
          </div>

          {/* Quantity */}
          <div>
            <label
              className="block text-sm font-bold text-[#1A1A1A] uppercase tracking-widest mb-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Quantity <span className="text-red-600">*</span>
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                value={quantity}
                min="0.1"
                step="0.1"
                onChange={(e) => {
                  setQuantity(e.target.value);
                  if (errors.quantity) setErrors((prev) => ({ ...prev, quantity: undefined }));
                }}
                className={`w-28 px-4 py-3 text-[#1A1A1A] bg-[#F5F2EB] font-bold text-base outline-none transition-all`}
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  border: errors.quantity ? "3px solid #ef4444" : "2px solid #1A1A1A",
                }}
              />
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as ProductUnit)}
                className="flex-1 px-4 py-3 text-[#1A1A1A] bg-[#F5F2EB] font-medium text-base outline-none cursor-pointer"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  border: "2px solid #1A1A1A",
                }}
              >
                {UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
            {errors.quantity && (
              <p className="mt-1 text-sm text-red-600 font-medium">{errors.quantity}</p>
            )}
          </div>

          {/* Purchase Date */}
          <div>
            <label
              className="block text-sm font-bold text-[#1A1A1A] uppercase tracking-widest mb-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Purchase Date <span className="text-red-600">*</span>
            </label>
            <input
              type="date"
              value={purchaseDate}
              max={today}
              onChange={(e) => {
                setPurchaseDate(e.target.value);
                if (errors.purchaseDate) setErrors((prev) => ({ ...prev, purchaseDate: undefined }));
              }}
              className="w-full px-4 py-3 text-[#1A1A1A] bg-[#F5F2EB] font-medium text-base outline-none"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                border: errors.purchaseDate ? "3px solid #ef4444" : "2px solid #1A1A1A",
              }}
            />
            {errors.purchaseDate && (
              <p className="mt-1 text-sm text-red-600 font-medium">{errors.purchaseDate}</p>
            )}
          </div>

          {/* Ran Out Date (Optional) */}
          <div className="md:col-span-2">
            <label
              className="block text-sm font-bold text-[#1A1A1A] uppercase tracking-widest mb-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Ran Out Date{" "}
              <span className="text-gray-400 font-normal normal-case tracking-normal">
                (optional — leave blank if still using)
              </span>
            </label>
            <input
              type="date"
              value={ranOutDate}
              min={purchaseDate || undefined}
              onChange={(e) => {
                setRanOutDate(e.target.value);
                if (errors.ranOutDate) setErrors((prev) => ({ ...prev, ranOutDate: undefined }));
              }}
              className="w-full md:w-1/2 px-4 py-3 text-[#1A1A1A] bg-[#F5F2EB] font-medium text-base outline-none"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                border: errors.ranOutDate ? "3px solid #ef4444" : "2px solid #1A1A1A",
              }}
            />
            {errors.ranOutDate && (
              <p className="mt-1 text-sm text-red-600 font-medium">{errors.ranOutDate}</p>
            )}
          </div>

          {/* Total Price (Optional) */}
          <div className="md:col-span-2">
            <label
              className="block text-sm font-bold text-[#1A1A1A] uppercase tracking-widest mb-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Total Price Paid{" "}
              <span className="text-gray-400 font-normal normal-case tracking-normal">
                (optional — used to calculate cost per day/week/month)
              </span>
            </label>
            <div className="flex items-center gap-0 w-full md:w-1/2">
              <span
                className="px-4 py-3 font-bold text-[#1A1A1A] bg-[#A8E63D] text-base select-none"
                style={{ border: "2px solid #1A1A1A", borderRight: "none" }}
              >
                $
              </span>
              <input
                type="number"
                value={totalPrice}
                min="0"
                step="0.01"
                placeholder="e.g. 8.99"
                onChange={(e) => {
                  setTotalPrice(e.target.value);
                  if (errors.totalPrice) setErrors((prev) => ({ ...prev, totalPrice: undefined }));
                }}
                className="flex-1 px-4 py-3 text-[#1A1A1A] bg-[#F5F2EB] font-medium text-base outline-none"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  border: errors.totalPrice ? "3px solid #ef4444" : "2px solid #1A1A1A",
                }}
              />
            </div>
            {errors.totalPrice && (
              <p className="mt-1 text-sm text-red-600 font-medium">{errors.totalPrice}</p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-6">
          <button
            type="submit"
            disabled={submitting}
            className="group relative flex items-center gap-3 px-8 py-4 bg-[#2D6A2D] text-[#A8E63D] font-bold text-lg uppercase tracking-wider transition-all active:scale-[0.96] disabled:opacity-70"
            style={{
              fontFamily: "'Archivo Black', sans-serif",
              border: "3px solid #1A1A1A",
              boxShadow: "4px 4px 0px #1A1A1A",
              letterSpacing: "0.1em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "6px 6px 0px #1A1A1A";
              (e.currentTarget as HTMLButtonElement).style.transform = "translate(-2px, -2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "4px 4px 0px #1A1A1A";
              (e.currentTarget as HTMLButtonElement).style.transform = "translate(0, 0)";
            }}
          >
            <Plus size={22} strokeWidth={3} />
            {submitting ? "TRACKING..." : "TRACK IT"}
          </button>
        </div>
      </form>
    </div>
  );
}
