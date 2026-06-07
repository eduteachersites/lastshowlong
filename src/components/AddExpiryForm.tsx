import React, { useState } from "react";
import { Plus, Pill } from "lucide-react";
import { ExpiryItem, ExpiryCategory } from "@/types/product";

const CATEGORIES: { value: ExpiryCategory; label: string; emoji: string }[] = [
  { value: "medication", label: "Medication", emoji: "💊" },
  { value: "supplement", label: "Supplement", emoji: "🧴" },
  { value: "food", label: "Food", emoji: "🥫" },
  { value: "cosmetic", label: "Cosmetic", emoji: "💄" },
  { value: "other", label: "Other", emoji: "📦" },
];

interface AddExpiryFormProps {
  onAdd: (item: Omit<ExpiryItem, "id" | "createdAt">) => void;
}

interface FormErrors {
  name?: string;
  expiryDate?: string;
}

export function AddExpiryForm({ onAdd }: AddExpiryFormProps) {
  const today = new Date().toISOString().split("T")[0];

  const [name, setName] = useState("");
  const [category, setCategory] = useState<ExpiryCategory>("medication");
  const [quantity, setQuantity] = useState<string>("");
  const [unit, setUnit] = useState<string>("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!name.trim()) newErrors.name = "Product name is required";
    if (!expiryDate) newErrors.expiryDate = "Expiry date is required";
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
        category,
        quantity: quantity ? Number(quantity) : undefined,
        unit: unit.trim() || undefined,
        purchaseDate: purchaseDate || undefined,
        expiryDate,
        notes: notes.trim() || undefined,
      });
      setName("");
      setCategory("medication");
      setQuantity("");
      setUnit("");
      setPurchaseDate("");
      setExpiryDate("");
      setNotes("");
      setErrors({});
      setSubmitting(false);
    }, 150);
  }

  return (
    <div
      className="bg-white rounded-none"
      style={{
        border: "3px solid #1A1A1A",
        boxShadow: "6px 6px 0px #1A1A1A",
      }}
    >
      {/* Form Header */}
      <div
        className="px-6 py-4 flex items-center gap-3"
        style={{
          borderBottom: "3px solid #1A1A1A",
          backgroundColor: "#A8E63D",
        }}
      >
        <Pill size={24} color="#1A1A1A" strokeWidth={2.5} />
        <h2
          className="text-xl font-bold text-[#1A1A1A] uppercase tracking-wide"
          style={{ fontFamily: "'Archivo Black', sans-serif" }}
        >
          Track Expiry Date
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
              Product / Medication Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="e.g. Ibuprofen, Vitamin C, Sunscreen..."
              className="w-full px-4 py-3 text-[#1A1A1A] bg-[#F5F2EB] font-medium text-base outline-none transition-all"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                border: errors.name ? "3px solid #ef4444" : "2px solid #1A1A1A",
              }}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600 font-medium">{errors.name}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label
              className="block text-sm font-bold text-[#1A1A1A] uppercase tracking-widest mb-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ExpiryCategory)}
              className="w-full px-4 py-3 text-[#1A1A1A] bg-[#F5F2EB] font-medium text-base outline-none cursor-pointer"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                border: "2px solid #1A1A1A",
              }}
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.emoji} {c.label}
                </option>
              ))}
            </select>
          </div>

          {/* Quantity + Unit */}
          <div>
            <label
              className="block text-sm font-bold text-[#1A1A1A] uppercase tracking-widest mb-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Quantity{" "}
              <span className="text-gray-400 font-normal normal-case tracking-normal">
                (optional)
              </span>
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                value={quantity}
                min="0.1"
                step="0.1"
                placeholder="e.g. 30"
                onChange={(e) => setQuantity(e.target.value)}
                className="w-28 px-4 py-3 text-[#1A1A1A] bg-[#F5F2EB] font-bold text-base outline-none"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  border: "2px solid #1A1A1A",
                }}
              />
              <input
                type="text"
                value={unit}
                placeholder="pills, ml, oz..."
                onChange={(e) => setUnit(e.target.value)}
                className="flex-1 px-4 py-3 text-[#1A1A1A] bg-[#F5F2EB] font-medium text-base outline-none"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  border: "2px solid #1A1A1A",
                }}
              />
            </div>
          </div>

          {/* Purchase Date */}
          <div>
            <label
              className="block text-sm font-bold text-[#1A1A1A] uppercase tracking-widest mb-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Purchase Date{" "}
              <span className="text-gray-400 font-normal normal-case tracking-normal">
                (optional)
              </span>
            </label>
            <input
              type="date"
              value={purchaseDate}
              max={today}
              onChange={(e) => setPurchaseDate(e.target.value)}
              className="w-full px-4 py-3 text-[#1A1A1A] bg-[#F5F2EB] font-medium text-base outline-none"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                border: "2px solid #1A1A1A",
              }}
            />
          </div>

          {/* Expiry Date */}
          <div>
            <label
              className="block text-sm font-bold text-[#1A1A1A] uppercase tracking-widest mb-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Expiry Date <span className="text-red-600">*</span>
            </label>
            <input
              type="date"
              value={expiryDate}
              onChange={(e) => {
                setExpiryDate(e.target.value);
                if (errors.expiryDate)
                  setErrors((prev) => ({ ...prev, expiryDate: undefined }));
              }}
              className="w-full px-4 py-3 text-[#1A1A1A] bg-[#F5F2EB] font-medium text-base outline-none"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                border: errors.expiryDate ? "3px solid #ef4444" : "2px solid #1A1A1A",
              }}
            />
            {errors.expiryDate && (
              <p className="mt-1 text-sm text-red-600 font-medium">{errors.expiryDate}</p>
            )}
          </div>

          {/* Notes */}
          <div className="md:col-span-2">
            <label
              className="block text-sm font-bold text-[#1A1A1A] uppercase tracking-widest mb-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Notes{" "}
              <span className="text-gray-400 font-normal normal-case tracking-normal">
                (optional)
              </span>
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Keep refrigerated, Take with food..."
              className="w-full px-4 py-3 text-[#1A1A1A] bg-[#F5F2EB] font-medium text-base outline-none"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                border: "2px solid #1A1A1A",
              }}
            />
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
