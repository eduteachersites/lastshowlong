import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { to: "/about", label: "About" },
    { to: "/data", label: "Data Management" },
  ];

  return (
    <nav
      className="w-full border-b-4 border-[#1A1A1A]"
      style={{ backgroundColor: "#1A1A1A" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        {/* Logo / Home link */}
        <Link
          to="/"
          className="text-[#A8E63D] font-black uppercase tracking-widest text-sm hover:text-white transition-colors"
          style={{ fontFamily: "'Archivo Black', sans-serif" }}
        >
          LASTS HOW LONG?
        </Link>

        {/* Desktop links */}
        <div className="hidden sm:flex items-center gap-1">
          {links.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className="px-4 py-2 text-sm font-bold uppercase tracking-wider transition-all"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: active ? "#A8E63D" : "#F5F2EB",
                  borderBottom: active ? "3px solid #A8E63D" : "3px solid transparent",
                }}
              >
                {link.label}
              </Link>
            );
          })}

        </div>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 h-0.5 transition-all"
            style={{ backgroundColor: "#A8E63D" }}
          />
          <span
            className="block w-6 h-0.5 transition-all"
            style={{ backgroundColor: "#A8E63D" }}
          />
          <span
            className="block w-6 h-0.5 transition-all"
            style={{ backgroundColor: "#A8E63D" }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="sm:hidden border-t-2 border-[#333]"
          style={{ backgroundColor: "#1A1A1A" }}
        >
          {links.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="block px-6 py-4 text-sm font-bold uppercase tracking-wider border-b border-[#333]"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: active ? "#A8E63D" : "#F5F2EB",
                  backgroundColor: active ? "#2D6A2D" : "transparent",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
