import React, { useState, useRef, useEffect } from "react";
import { Trash2, CheckCircle, X } from "lucide-react";
import { Product } from "@/types/product";
import { DurationBadge } from "@/components/DurationBadge";
import { calculateDuration } from "@/hooks/use-products";

type CostPeriod = "day" | "week" | "month";

interface ProductCardProps {
  product: Product;
  onDelete: (id: string) => void;
  onMarkFinished: (id: string, ranOutDate: string) => void;
  onUpdateRanOutDate: (id: string, ranOutDate: string) => void;
  animateIn?: boolean;
}

export function ProductCard({
  product,
  onDelete,
  onMarkFinished,
  onUpdateRanOutDate,
  animateIn = false,
}: ProductCardProps) {
  const [deleting, setDeleting] = useState(false);
  const [showFinishInput, setShowFinishInput] = useState(false);
  const [showEditInput, setShowEditInput] = useState(false);
  const [dateInput, setDateInput] = useState("");
  const [dateError, setDateError] = useState("");
  const [badgeAnimate, setBadgeAnimate] = useState(false);
  const [costPeriod, setCostPeriod] = useState<CostPeriod>("day");
  const inputRef = useRef<HTMLInputElement>(null);

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    if ((showFinishInput || showEditInput) && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showFinishInput, showEditInput]);

  function handleDelete() {
    setDeleting(true);
    setTimeout(() => onDelete(product.id), 450);
  }

  function handleFinishSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!dateInput) {
      setDateError("Please enter a date");
      return;
    }
    if (new Date(dateInput) < new Date(product.purchaseDate)) {
      setDateError("Must be after the purchase date");
      return;
    }
    onMarkFinished(product.id, dateInput);
    setShowFinishInput(false);
    setDateInput("");
    setDateError("");
    setBadgeAnimate(true);
    setTimeout(() => setBadgeAnimate(false), 600);
  }

  function handleEditSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!dateInput) {
      setDateError("Please enter a date");
      return;
    }
    if (new Date(dateInput) < new Date(product.purchaseDate)) {
      setDateError("Must be after the purchase date");
      return;
    }
    onUpdateRanOutDate(product.id, dateInput);
    setShowEditInput(false);
    setDateInput("");
    setDateError("");
    setBadgeAnimate(true);
    setTimeout(() => setBadgeAnimate(false), 600);
  }

  function openEditInput() {
    setDateInput(product.ranOutDate || today);
    setDateError("");
    setShowEditInput(true);
  }

  function formatDate(dateStr: string): string {
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  // Compute duration in days (use today if still active)
  const endDate = product.ranOutDate || new Date().toISOString().split("T")[0];
  const durationDays = calculateDuration(product.purchaseDate, endDate);
  const validDuration = durationDays > 0;

  // Usage rate: units per day
  const usagePerDay = validDuration ? product.quantity / durationDays : null;

  // Format usage rate nicely
  function formatUsage(val: number): string {
    if (val >= 1) return val.toFixed(2);
    // show as fraction-ish
    return val < 0.01 ? "<0.01" : val.toFixed(3);
  }

  // Cost per period
  const costPerDay =
    validDuration && product.totalPrice != null ? product.totalPrice / durationDays : null;

  function formatCost(cost: number): string {
    if (cost < 0.01) return "<$0.01";
    if (cost < 1) return `${(cost * 100).toFixed(1)}¢`;
    return `$${cost.toFixed(2)}`;
  }

  function getPeriodCost(): string | null {
    if (costPerDay == null) return null;
    const multiplier = costPeriod === "day" ? 1 : costPeriod === "week" ? 7 : 30.44;
    return formatCost(costPerDay * multiplier);
  }

  return (
    <div
      className={`relative flex flex-col bg-white ${
        deleting ? "animate-card-shake" : animateIn ? "animate-pop-in" : ""
      }`}
      style={{
        border: "3px solid #1A1A1A",
        boxShadow: "5px 5px 0px #1A1A1A",
        transition: "box-shadow 0.15s, transform 0.15s",
      }}
      onMouseEnter={(e) => {
        if (!deleting) {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "7px 7px 0px #2D6A2D";
          (e.currentTarget as HTMLDivElement).style.transform = "translate(-2px, -2px)";
        }
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = "5px 5px 0px #1A1A1A";
        (e.currentTarget as HTMLDivElement).style.transform = "translate(0, 0)";
      }}
    >
      {/* Card Top Accent */}
      <div
        className="h-2 w-full"
        style={{ backgroundColor: product.ranOutDate ? "#2D6A2D" : "#A8E63D" }}
      />

      {/* Card Body */}
      <div className="p-5 flex flex-col gap-4 flex-1">
        {/* Header Row: Name + Delete */}
        <div className="flex items-start justify-between gap-2">
          <h3
            className="font-bold text-[#1A1A1A] leading-tight flex-1"
            style={{
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)",
              wordBreak: "break-word",
            }}
          >
            {product.name}
          </h3>
          <button
            onClick={handleDelete}
            className="flex-shrink-0 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Delete entry"
            style={{ border: "1.5px solid transparent" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.border = "1.5px solid #ef4444";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.border = "1.5px solid transparent";
            }}
          >
            <Trash2 size={18} strokeWidth={2} />
          </button>
        </div>

        {/* Quantity */}
        <div
          className="inline-flex items-baseline gap-1"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <span className="text-2xl font-bold text-[#2D6A2D]">{product.quantity}</span>
          <span className="text-base font-semibold text-[#1A1A1A] opacity-70">{product.unit}</span>
        </div>

        {/* Dates */}
        <div
          className="flex flex-col gap-1 text-sm text-gray-600"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#1A1A1A] uppercase tracking-wide text-xs">Bought:</span>
            <span>{formatDate(product.purchaseDate)}</span>
          </div>
          {product.ranOutDate && (
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[#1A1A1A] uppercase tracking-wide text-xs">Ran out:</span>
              <span>{formatDate(product.ranOutDate)}</span>
            </div>
          )}
        </div>

        {/* Duration Badge */}
        <div>
          <DurationBadge
            purchaseDate={product.purchaseDate}
            ranOutDate={product.ranOutDate}
            onEdit={product.ranOutDate ? openEditInput : undefined}
            animate={badgeAnimate}
          />
        </div>

        {/* Usage Rate + Cost Stats */}
        {validDuration && (usagePerDay != null || costPerDay != null) && (
          <div
            className="flex flex-col gap-2 p-3"
            style={{
              border: "2px solid #1A1A1A",
              backgroundColor: "#F5F2EB",
            }}
          >
            {/* Usage Rate */}
            {usagePerDay != null && (
              <div className="flex items-baseline justify-between gap-2">
                <span
                  className="text-xs font-bold uppercase tracking-widest text-gray-500"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Usage Rate
                </span>
                <span
                  className="text-sm font-bold text-[#2D6A2D]"
                  style={{ fontFamily: "'Archivo Black', sans-serif" }}
                >
                  {formatUsage(usagePerDay)}{" "}
                  <span
                    className="text-xs font-normal text-[#1A1A1A]"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {product.unit}/day
                  </span>
                </span>
              </div>
            )}

            {/* Cost per period */}
            {costPerDay != null && (
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span
                  className="text-xs font-bold uppercase tracking-widest text-gray-500"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Cost
                </span>
                <div className="flex items-center gap-1">
                  <span
                    className="text-sm font-bold text-[#2D6A2D]"
                    style={{ fontFamily: "'Archivo Black', sans-serif" }}
                  >
                    {getPeriodCost()}
                  </span>
                  <span
                    className="text-xs text-gray-500 font-medium"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    /
                  </span>
                  {/* Period toggle buttons */}
                  <div className="flex">
                    {(["day", "week", "month"] as CostPeriod[]).map((p) => (
                      <button
                        key={p}
                        onClick={() => setCostPeriod(p)}
                        className="px-2 py-0.5 text-xs font-bold uppercase transition-all"
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          backgroundColor: costPeriod === p ? "#2D6A2D" : "transparent",
                          color: costPeriod === p ? "#A8E63D" : "#888",
                          border: "1.5px solid #1A1A1A",
                          marginLeft: p === "day" ? "0" : "-1.5px",
                        }}
                      >
                        {p === "day" ? "D" : p === "week" ? "W" : "M"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Mark as Finished Inline Input */}
        {!product.ranOutDate && showFinishInput && (
          <form
            onSubmit={handleFinishSubmit}
            className="mt-1 p-3 bg-[#F5F2EB]"
            style={{ border: "2px solid #2D6A2D" }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest text-[#2D6A2D] mb-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              When did it run out?
            </p>
            <div className="flex gap-2 items-center flex-wrap">
              <input
                ref={inputRef}
                type="date"
                value={dateInput}
                min={product.purchaseDate}
                max={today}
                onChange={(e) => {
                  setDateInput(e.target.value);
                  setDateError("");
                }}
                className="px-3 py-2 text-sm text-[#1A1A1A] bg-white font-medium outline-none"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  border: dateError ? "2px solid #ef4444" : "2px solid #1A1A1A",
                }}
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex items-center gap-1 px-3 py-2 text-sm font-bold text-[#A8E63D] bg-[#2D6A2D] uppercase tracking-wide transition-all active:scale-[0.96]"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    border: "2px solid #1A1A1A",
                    boxShadow: "2px 2px 0px #1A1A1A",
                  }}
                >
                  <CheckCircle size={14} strokeWidth={2.5} />
                  Done
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowFinishInput(false);
                    setDateInput("");
                    setDateError("");
                  }}
                  className="flex items-center p-2 text-gray-500 hover:text-gray-700 transition-colors"
                  style={{ border: "2px solid #1A1A1A" }}
                >
                  <X size={14} strokeWidth={2.5} />
                </button>
              </div>
            </div>
            {dateError && (
              <p className="mt-1 text-xs text-red-600 font-medium">{dateError}</p>
            )}
          </form>
        )}

        {/* Edit Ran-Out Date */}
        {product.ranOutDate && showEditInput && (
          <form
            onSubmit={handleEditSubmit}
            className="mt-1 p-3 bg-[#F5F2EB]"
            style={{ border: "2px solid #2D6A2D" }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest text-[#2D6A2D] mb-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Edit ran-out date
            </p>
            <div className="flex gap-2 items-center flex-wrap">
              <input
                ref={inputRef}
                type="date"
                value={dateInput}
                min={product.purchaseDate}
                onChange={(e) => {
                  setDateInput(e.target.value);
                  setDateError("");
                }}
                className="px-3 py-2 text-sm text-[#1A1A1A] bg-white font-medium outline-none"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  border: dateError ? "2px solid #ef4444" : "2px solid #1A1A1A",
                }}
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex items-center gap-1 px-3 py-2 text-sm font-bold text-[#A8E63D] bg-[#2D6A2D] uppercase tracking-wide transition-all active:scale-[0.96]"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    border: "2px solid #1A1A1A",
                    boxShadow: "2px 2px 0px #1A1A1A",
                  }}
                >
                  <CheckCircle size={14} strokeWidth={2.5} />
                  Update
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditInput(false);
                    setDateInput("");
                    setDateError("");
                  }}
                  className="flex items-center p-2 text-gray-500 hover:text-gray-700 transition-colors"
                  style={{ border: "2px solid #1A1A1A" }}
                >
                  <X size={14} strokeWidth={2.5} />
                </button>
              </div>
            </div>
            {dateError && (
              <p className="mt-1 text-xs text-red-600 font-medium">{dateError}</p>
            )}
          </form>
        )}

        {/* Ran Out CTA */}
        {!product.ranOutDate && !showFinishInput && (
          <button
            onClick={() => {
              setDateInput(today);
              setShowFinishInput(true);
            }}
            className="mt-auto flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-[#2D6A2D] uppercase tracking-wide transition-all hover:bg-[#A8E63D] active:scale-[0.96]"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              border: "2px solid #2D6A2D",
              boxShadow: "2px 2px 0px #2D6A2D",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "3px 3px 0px #1A1A1A";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "2px 2px 0px #2D6A2D";
            }}
          >
            <span>📦</span> Ran Out?
          </button>
        )}
      </div>
    </div>
  );
}
