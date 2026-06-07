import React, { useState } from "react";
import { Trash2, CalendarClock, Pencil, Check, X } from "lucide-react";
import { ExpiryItem } from "@/types/product";
import { daysUntilExpiry } from "@/hooks/use-expiry-items";

const CATEGORY_EMOJI: Record<ExpiryItem["category"], string> = {
  medication: "💊",
  supplement: "🧴",
  food: "🥫",
  cosmetic: "💄",
  other: "📦",
};

interface ExpiryCardProps {
  item: ExpiryItem;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<ExpiryItem>) => void;
  isNew?: boolean;
}

export function ExpiryCard({ item, onDelete, onUpdate, isNew }: ExpiryCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [editingDate, setEditingDate] = useState(false);
  const [newExpiryDate, setNewExpiryDate] = useState(item.expiryDate);
  const [dateError, setDateError] = useState("");

  const days = daysUntilExpiry(item.expiryDate);
  const isExpired = days < 0;
  const isExpiringSoon = !isExpired && days <= 30;

  function handleDelete() {
    setIsDeleting(true);
    setTimeout(() => onDelete(item.id), 400);
  }

  function handleSaveDate() {
    if (!newExpiryDate) {
      setDateError("Please enter a date");
      return;
    }
    setDateError("");
    onUpdate(item.id, { expiryDate: newExpiryDate });
    setEditingDate(false);
  }

  function handleCancelEdit() {
    setNewExpiryDate(item.expiryDate);
    setDateError("");
    setEditingDate(false);
  }

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  let badgeBg = "#A8E63D";
  let badgeText = "#1A1A1A";
  let badgeLabel = `${days}d left`;

  if (isExpired) {
    badgeBg = "#1A1A1A";
    badgeText = "#F5F2EB";
    badgeLabel = `Expired ${Math.abs(days)}d ago`;
  } else if (isExpiringSoon) {
    badgeBg = "#FF6B35";
    badgeText = "#FFFFFF";
    badgeLabel = days === 0 ? "Expires TODAY" : `${days}d left`;
  }

  return (
    <div
      className="bg-white rounded-none flex flex-col"
      style={{
        border: "3px solid #1A1A1A",
        boxShadow: isNew ? "6px 6px 0px #A8E63D" : "6px 6px 0px #1A1A1A",
        animation: isNew ? "popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)" : undefined,
        opacity: isDeleting ? 0 : 1,
        transform: isDeleting ? "scale(0.95)" : undefined,
        transition: "opacity 0.3s, transform 0.3s",
      }}
    >
      {/* Card Top Bar */}
      <div
        className="px-4 py-2 flex items-center justify-between"
        style={{
          borderBottom: "2px solid #1A1A1A",
          backgroundColor: isExpired
            ? "#1A1A1A"
            : isExpiringSoon
            ? "#FF6B35"
            : "#A8E63D",
        }}
      >
        <span
          className="text-xs font-bold uppercase tracking-widest"
          style={{
            color: isExpired ? "#A8E63D" : "#1A1A1A",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          {CATEGORY_EMOJI[item.category]} {item.category}
        </span>
        <button
          onClick={handleDelete}
          className="p-1 transition-all hover:scale-110 active:scale-95"
          title="Delete entry"
        >
          <Trash2
            size={16}
            color={isExpired ? "#A8E63D" : "#1A1A1A"}
            strokeWidth={2.5}
          />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        {/* Product Name */}
        <h3
          className="text-2xl font-bold text-[#1A1A1A] leading-tight"
          style={{ fontFamily: "'Archivo Black', sans-serif" }}
        >
          {item.name}
        </h3>

        {/* Quantity */}
        {item.quantity && (
          <p
            className="text-sm text-gray-600 font-medium"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {item.quantity} {item.unit || ""}
          </p>
        )}

        {/* Notes */}
        {item.notes && (
          <p
            className="text-xs text-gray-500 italic border-l-2 border-gray-300 pl-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {item.notes}
          </p>
        )}

        {/* Dates */}
        <div
          className="flex flex-col gap-1 text-sm text-gray-600"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {item.purchaseDate && (
            <span>
              <span className="font-bold text-[#1A1A1A]">Purchased:</span>{" "}
              {formatDate(item.purchaseDate)}
            </span>
          )}
          <div className="flex items-center gap-2">
            <CalendarClock size={14} strokeWidth={2} />
            <span className="font-bold text-[#1A1A1A]">Expires:</span>{" "}
            {editingDate ? (
              <div className="flex items-center gap-2 flex-wrap">
                <input
                  type="date"
                  value={newExpiryDate}
                  onChange={(e) => {
                    setNewExpiryDate(e.target.value);
                    if (dateError) setDateError("");
                  }}
                  className="px-2 py-1 text-xs bg-[#F5F2EB] outline-none"
                  style={{ border: dateError ? "2px solid #ef4444" : "2px solid #1A1A1A" }}
                  autoFocus
                />
                <button onClick={handleSaveDate} className="p-0.5 hover:opacity-70">
                  <Check size={14} color="#2D6A2D" strokeWidth={3} />
                </button>
                <button onClick={handleCancelEdit} className="p-0.5 hover:opacity-70">
                  <X size={14} color="#ef4444" strokeWidth={3} />
                </button>
              </div>
            ) : (
              <span>{formatDate(item.expiryDate)}</span>
            )}
            {!editingDate && (
              <button
                onClick={() => setEditingDate(true)}
                className="ml-1 opacity-50 hover:opacity-100 transition-opacity"
                title="Edit expiry date"
              >
                <Pencil size={12} strokeWidth={2.5} />
              </button>
            )}
          </div>
          {dateError && <p className="text-xs text-red-600 font-medium">{dateError}</p>}
        </div>

        {/* Status Badge */}
        <div className="mt-auto pt-3">
          <span
            className="inline-block px-3 py-1.5 text-sm font-bold uppercase tracking-wider"
            style={{
              backgroundColor: badgeBg,
              color: badgeText,
              border: `2px solid ${isExpired ? "#A8E63D" : "#1A1A1A"}`,
              fontFamily: "'Archivo Black', sans-serif",
              animation: "stampIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            {badgeLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
