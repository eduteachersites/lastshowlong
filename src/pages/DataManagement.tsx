import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";

const STORAGE_KEYS = ["lasts-how-long-products", "lasts-how-long-expiry"];

function getAllData() {
  const data: Record<string, unknown> = {};
  for (const key of STORAGE_KEYS) {
    try {
      const raw = localStorage.getItem(key);
      data[key] = raw ? JSON.parse(raw) : [];
    } catch {
      data[key] = [];
    }
  }
  return data;
}

function exportData() {
  const data = getAllData();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `lasts-how-long-backup-${new Date().toISOString().split("T")[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function DataManagement() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importStatus, setImportStatus] = useState<"idle" | "success" | "error">("idle");
  const [importMessage, setImportMessage] = useState("");
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const totalEntries = STORAGE_KEYS.reduce((acc, key) => {
    try {
      const raw = localStorage.getItem(key);
      const arr = raw ? JSON.parse(raw) : [];
      return acc + (Array.isArray(arr) ? arr.length : 0);
    } catch {
      return acc;
    }
  }, 0);

  const storageSize = (() => {
    let total = 0;
    for (const key of STORAGE_KEYS) {
      const val = localStorage.getItem(key) || "";
      total += key.length + val.length;
    }
    return (total * 2 / 1024).toFixed(1); // bytes → KB (UTF-16)
  })();

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const json = JSON.parse(ev.target?.result as string);
        let imported = 0;
        for (const key of STORAGE_KEYS) {
          if (json[key] !== undefined) {
            localStorage.setItem(key, JSON.stringify(json[key]));
            imported++;
          }
        }
        if (imported === 0) {
          setImportStatus("error");
          setImportMessage("No recognisable data found in this file.");
        } else {
          setImportStatus("success");
          setImportMessage(
            `Successfully imported data. Refresh the page to see your restored entries.`
          );
        }
      } catch {
        setImportStatus("error");
        setImportMessage("Invalid JSON file. Please use a file exported from this app.");
      }
    };
    reader.readAsText(file);
    // reset input so the same file can be re-imported if needed
    e.target.value = "";
  }

  function handleClearAll() {
    for (const key of STORAGE_KEYS) {
      localStorage.removeItem(key);
    }
    setShowClearConfirm(false);
    setImportStatus("success");
    setImportMessage("All data cleared. Refresh the page to see an empty tracker.");
  }

  return (
    <div
      className="min-h-screen dot-grid"
      style={{ backgroundColor: "#F5F2EB", fontFamily: "'Space Grotesk', sans-serif" }}
    >
      <Navbar />

      {/* Page header */}
      <section
        className="w-full border-b-4 border-[#1A1A1A]"
        style={{ backgroundColor: "#2D6A2D" }}
      >
        <div className="max-w-3xl mx-auto px-6 py-12">
          <p
            className="text-[#A8E63D] text-sm font-black uppercase tracking-widest mb-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Manage Your Data
          </p>
          <h1
            className="text-[#F5F2EB] leading-none"
            style={{
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: "clamp(2rem, 6vw, 3.5rem)",
              textShadow: "3px 3px 0px rgba(0,0,0,0.25)",
            }}
          >
            Data Management
          </h1>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 py-12 flex flex-col gap-8">

        {/* Local Storage Notice */}
        <div
          className="p-6 md:p-8"
          style={{
            border: "3px solid #1A1A1A",
            boxShadow: "6px 6px 0px #1A1A1A",
            backgroundColor: "#fff",
          }}
        >
          <h2
            className="text-3xl md:text-4xl font-black text-[#1A1A1A] mb-4 leading-tight"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            This is a local storage app.
          </h2>
          <p className="text-base text-[#555] leading-relaxed">
            All your product data lives exclusively in <strong>your browser's local storage</strong>.
            There are no servers, no accounts, and no cloud sync. This means your data is
            completely private — but it also means you're responsible for keeping it safe.
          </p>
        </div>

        {/* Export CTA */}
        <div
          className="p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5"
          style={{
            border: "3px solid #1A1A1A",
            boxShadow: "6px 6px 0px #A8E63D",
            backgroundColor: "#A8E63D",
          }}
        >
          <div className="flex-1">
            <p
              className="text-lg font-black text-[#1A1A1A] uppercase tracking-wide mb-1"
              style={{ fontFamily: "'Archivo Black', sans-serif" }}
            >
              Think of export as your "Save" button.
            </p>
            <p className="text-sm text-[#333]">
              Export your data regularly as a JSON backup. It's quick and keeps you protected.
            </p>
          </div>
          <button
            onClick={exportData}
            className="shrink-0 px-7 py-3 font-black uppercase tracking-widest text-[#F5F2EB] text-sm transition-transform active:scale-95 hover:brightness-90"
            style={{
              fontFamily: "'Archivo Black', sans-serif",
              backgroundColor: "#2D6A2D",
              border: "3px solid #1A1A1A",
              boxShadow: "4px 4px 0px #1A1A1A",
            }}
          >
            ↓ Export Data
          </button>
        </div>

        {/* Storage Info */}
        <div
          className="p-6 md:p-8 flex flex-col gap-5"
          style={{
            border: "3px solid #1A1A1A",
            boxShadow: "6px 6px 0px #1A1A1A",
            backgroundColor: "#fff",
          }}
        >
          <h3
            className="text-2xl font-black text-[#1A1A1A]"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            Storage Information
          </h3>

          <div className="flex flex-col gap-3">
            {[
              { label: "Current Storage", value: "Local Browser Storage" },
              {
                label: "Data Persistence",
                value: "Your data is stored locally on this device",
              },
              { label: "Privacy", value: "All data remains on your device only" },
              {
                label: "Total Entries",
                value: `${totalEntries} product${totalEntries !== 1 ? "s" : ""} tracked`,
              },
              { label: "Approx. Storage Used", value: `${storageSize} KB` },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-3 border-b border-gray-200 last:border-0"
              >
                <span className="text-xs font-black uppercase tracking-widest text-gray-500 sm:w-48 shrink-0">
                  {label}
                </span>
                <span className="text-base text-[#1A1A1A] font-medium">{value}</span>
              </div>
            ))}
          </div>

          <div
            className="p-4 flex gap-3 items-start"
            style={{
              border: "2px solid #E8A020",
              backgroundColor: "#FFF8EE",
            }}
          >
            <span className="text-xl">⚠️</span>
            <p className="text-sm text-[#7A4A00] leading-relaxed">
              <strong>Clear History Warning:</strong> Your data will be erased if you clear your
              browser history or site data. Please periodically export your data to avoid losing it.
            </p>
          </div>
        </div>

        {/* Export */}
        <div
          className="p-6 md:p-8 flex flex-col gap-4"
          style={{
            border: "3px solid #1A1A1A",
            boxShadow: "6px 6px 0px #1A1A1A",
            backgroundColor: "#fff",
          }}
        >
          <h3
            className="text-2xl font-black text-[#1A1A1A]"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            Export Data
          </h3>
          <p className="text-sm text-[#555]">
            Download your data as a JSON file for backup or to transfer to another device.
          </p>
          <button
            onClick={exportData}
            className="self-start px-7 py-3 font-black uppercase tracking-widest text-[#F5F2EB] text-sm transition-transform active:scale-95 hover:brightness-90"
            style={{
              fontFamily: "'Archivo Black', sans-serif",
              backgroundColor: "#2D6A2D",
              border: "3px solid #1A1A1A",
              boxShadow: "4px 4px 0px #1A1A1A",
            }}
          >
            ↓ Download JSON Backup
          </button>
        </div>

        {/* Import */}
        <div
          className="p-6 md:p-8 flex flex-col gap-4"
          style={{
            border: "3px solid #1A1A1A",
            boxShadow: "6px 6px 0px #1A1A1A",
            backgroundColor: "#fff",
          }}
        >
          <h3
            className="text-2xl font-black text-[#1A1A1A]"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            Import Data
          </h3>
          <p className="text-sm text-[#555]">
            Restore data from a previously exported JSON file.
          </p>

          <div
            className="p-3 flex gap-2 items-start"
            style={{ border: "2px solid #C0392B", backgroundColor: "#FFF0EE" }}
          >
            <span className="text-base">🚨</span>
            <p className="text-sm text-[#7A1010] font-medium">
              <strong>Warning:</strong> This will replace all current data with the contents of the
              imported file.
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={handleImport}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="self-start px-7 py-3 font-black uppercase tracking-widest text-[#1A1A1A] text-sm transition-transform active:scale-95 hover:brightness-90"
            style={{
              fontFamily: "'Archivo Black', sans-serif",
              backgroundColor: "#F5F2EB",
              border: "3px solid #1A1A1A",
              boxShadow: "4px 4px 0px #1A1A1A",
            }}
          >
            ↑ Choose JSON File
          </button>

          {importStatus !== "idle" && (
            <div
              className="p-4"
              style={{
                border: `2px solid ${importStatus === "success" ? "#2D6A2D" : "#C0392B"}`,
                backgroundColor: importStatus === "success" ? "#EAF7E4" : "#FFF0EE",
              }}
            >
              <p
                className="text-sm font-bold"
                style={{ color: importStatus === "success" ? "#2D6A2D" : "#C0392B" }}
              >
                {importStatus === "success" ? "✅ " : "❌ "}
                {importMessage}
              </p>
            </div>
          )}
        </div>

        {/* Danger Zone */}
        <div
          className="p-6 md:p-8 flex flex-col gap-4"
          style={{
            border: "3px solid #C0392B",
            boxShadow: "6px 6px 0px #C0392B",
            backgroundColor: "#fff",
          }}
        >
          <h3
            className="text-2xl font-black text-[#C0392B]"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            Danger Zone
          </h3>
          <p className="text-sm text-[#555]">
            Permanently delete all tracked products and expiry items. This cannot be undone —
            export your data first.
          </p>

          {!showClearConfirm ? (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="self-start px-7 py-3 font-black uppercase tracking-widest text-white text-sm transition-transform active:scale-95 hover:brightness-90"
              style={{
                fontFamily: "'Archivo Black', sans-serif",
                backgroundColor: "#C0392B",
                border: "3px solid #1A1A1A",
                boxShadow: "4px 4px 0px #1A1A1A",
              }}
            >
              🗑 Clear All Data
            </button>
          ) : (
            <div
              className="p-4 flex flex-col gap-3"
              style={{ border: "2px solid #C0392B", backgroundColor: "#FFF0EE" }}
            >
              <p className="text-sm font-bold text-[#7A1010]">
                Are you sure? This will erase every entry permanently.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={handleClearAll}
                  className="px-5 py-2 font-black uppercase tracking-widest text-white text-sm transition-transform active:scale-95"
                  style={{
                    fontFamily: "'Archivo Black', sans-serif",
                    backgroundColor: "#C0392B",
                    border: "2px solid #1A1A1A",
                    boxShadow: "3px 3px 0px #1A1A1A",
                  }}
                >
                  Yes, Delete Everything
                </button>
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="px-5 py-2 font-black uppercase tracking-widest text-[#1A1A1A] text-sm transition-transform active:scale-95"
                  style={{
                    fontFamily: "'Archivo Black', sans-serif",
                    backgroundColor: "#F5F2EB",
                    border: "2px solid #1A1A1A",
                    boxShadow: "3px 3px 0px #1A1A1A",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <footer
        className="mt-4 bg-[#1A1A1A] pt-10 pb-8 flex flex-col gap-6 px-6"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        <p className="text-center text-sm text-white">
          Made with <span className="text-red-500">♥</span> in{" "}
          <span className="font-bold text-white">Montague, PEI</span>
        </p>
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
        <p
          className="text-center text-sm text-gray-400"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          © 2026 Nejo Studios. All rights reserved.
        </p>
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
