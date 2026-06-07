import React from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";

const features = [
  {
    emoji: "⏱",
    title: "Duration Tracker",
    desc: "Log a product, choose a start date, and the app tracks how long it lasts. When you run out, mark it finished and see exactly how many days it lasted.",
  },
  {
    emoji: "📅",
    title: "Expiry Tracker",
    desc: "Track best-before dates on food, medicine, and more. Know what's expiring soon so nothing goes to waste.",
  },
  {
    emoji: "📊",
    title: "Usage Rate",
    desc: "Automatically calculates how much of a product you consume per day based on quantity and duration. No spreadsheets required.",
  },
  {
    emoji: "💰",
    title: "Cost Analytics",
    desc: "Enter the price you paid and instantly see your cost per day, week, or month for any product. Budget smarter.",
  },
  {
    emoji: "🔒",
    title: "100% Private",
    desc: "Everything lives in your browser's local storage. No accounts, no servers, no cloud. Your data never leaves your device.",
  },
  {
    emoji: "💾",
    title: "Import & Export",
    desc: "Download your data as a JSON backup any time. Re-import it on another device or after clearing your browser.",
  },
];

export default function About() {
  return (
    <div
      className="min-h-screen dot-grid"
      style={{ backgroundColor: "#F5F2EB", fontFamily: "'Space Grotesk', sans-serif" }}
    >
      <Navbar />

      {/* Hero */}
      <section
        className="w-full stripe-header"
        style={{ backgroundColor: "#2D6A2D", borderBottom: "4px solid #1A1A1A" }}
      >
        <div className="max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <p
            className="text-[#A8E63D] text-sm font-black uppercase tracking-widest mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            About the App
          </p>
          <h1
            className="text-[#F5F2EB] leading-none tracking-tight mb-6"
            style={{
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: "clamp(2.8rem, 8vw, 5.5rem)",
              textShadow: "4px 4px 0px rgba(0,0,0,0.25)",
            }}
          >
            Know Exactly How Long
            <br />
            <span style={{ color: "#A8E63D" }}>Everything Lasts.</span>
          </h1>
          <p
            className="text-[#F5F2EB] text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed"
            style={{ opacity: 0.88 }}
          >
            A personal household tracker that turns everyday consumption into{" "}
            <strong style={{ color: "#A8E63D" }}>real, actionable numbers</strong> — so you
            can shop smarter, waste less, and feel in control.
          </p>
        </div>
      </section>

      {/* What it does */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2
          className="text-4xl md:text-5xl font-black text-[#1A1A1A] mb-3"
          style={{ fontFamily: "'Archivo Black', sans-serif" }}
        >
          What Is It?
        </h2>
        <div
          className="w-20 h-2 mb-8"
          style={{ backgroundColor: "#A8E63D", border: "2px solid #1A1A1A" }}
        />
        <p className="text-lg md:text-xl text-[#1A1A1A] leading-relaxed max-w-3xl mb-6">
          <strong>Lasts How Long?</strong> is a dead-simple consumption tracker for the household
          products you use every day — toilet paper, shampoo, coffee, vitamins, cleaning supplies,
          and more.
        </p>
        <p className="text-lg md:text-xl text-[#555] leading-relaxed max-w-3xl">
          Open a new roll of paper towels? Log it. Two weeks later when you run out, hit "Mark as
          Finished" and the app instantly tells you it lasted 14 days and cost you 7¢/day. No
          math. No spreadsheets. Just honest numbers about your life.
        </p>
      </section>

      {/* Feature cards */}
      <section
        className="w-full border-t-4 border-b-4 border-[#1A1A1A] py-16"
        style={{ backgroundColor: "#F5F2EB" }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2
            className="text-4xl md:text-5xl font-black text-[#1A1A1A] mb-3"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            Features
          </h2>
          <div
            className="w-20 h-2 mb-10"
            style={{ backgroundColor: "#2D6A2D", border: "2px solid #1A1A1A" }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {features.map((f) => (
              <div
                key={f.title}
                className="p-6 flex flex-col gap-3"
                style={{
                  border: "3px solid #1A1A1A",
                  boxShadow: "5px 5px 0px #1A1A1A",
                  backgroundColor: "#fff",
                }}
              >
                <span className="text-3xl">{f.emoji}</span>
                <h3
                  className="text-xl font-black text-[#2D6A2D]"
                  style={{ fontFamily: "'Archivo Black', sans-serif" }}
                >
                  {f.title}
                </h3>
                <p className="text-sm text-[#555] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why section */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2
          className="text-4xl md:text-5xl font-black text-[#1A1A1A] mb-3"
          style={{ fontFamily: "'Archivo Black', sans-serif" }}
        >
          Why Bother?
        </h2>
        <div
          className="w-20 h-2 mb-8"
          style={{ backgroundColor: "#A8E63D", border: "2px solid #1A1A1A" }}
        />
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              heading: "Stop Guessing",
              body: "Most people have no idea how fast they go through a bottle of shampoo or a box of cereal. Now you will.",
            },
            {
              heading: "Budget Better",
              body: "Seeing that your coffee costs $1.40/day makes grocery decisions crystal clear. Small numbers, big awareness.",
            },
            {
              heading: "Zero Friction",
              body: "No sign-up, no subscription, no app store. Just open the page and start tracking. Your data is always right here.",
            },
          ].map((item) => (
            <div
              key={item.heading}
              className="p-6"
              style={{
                border: "3px solid #1A1A1A",
                boxShadow: "5px 5px 0px #2D6A2D",
                backgroundColor: "#F5F2EB",
              }}
            >
              <h3
                className="text-2xl font-black text-[#1A1A1A] mb-3"
                style={{ fontFamily: "'Archivo Black', sans-serif" }}
              >
                {item.heading}
              </h3>
              <p className="text-base text-[#555] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="w-full border-t-4 border-[#1A1A1A] py-14 text-center"
        style={{ backgroundColor: "#A8E63D" }}
      >
        <h2
          className="text-4xl md:text-5xl font-black text-[#1A1A1A] mb-6"
          style={{ fontFamily: "'Archivo Black', sans-serif" }}
        >
          Ready to start tracking?
        </h2>
        <Link
          to="/"
          className="inline-block px-10 py-4 text-lg font-black uppercase tracking-widest text-[#F5F2EB] transition-transform active:scale-95"
          style={{
            fontFamily: "'Archivo Black', sans-serif",
            backgroundColor: "#2D6A2D",
            border: "3px solid #1A1A1A",
            boxShadow: "5px 5px 0px #1A1A1A",
          }}
        >
          Track Your First Product →
        </Link>
      </section>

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
