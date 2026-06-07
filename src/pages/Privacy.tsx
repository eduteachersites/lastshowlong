import React from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";

const LAST_UPDATED = "June 2025";

export default function Privacy() {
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
            Nejo Studios · Lasts How Long?
          </p>
          <h1
            className="text-[#F5F2EB] leading-none"
            style={{
              fontFamily: "'Archivo Black', sans-serif",
              fontSize: "clamp(2rem, 6vw, 3.5rem)",
              textShadow: "3px 3px 0px rgba(0,0,0,0.25)",
            }}
          >
            Privacy Policy
          </h1>
          <p className="text-[#A8E63D] text-sm mt-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Last updated: {LAST_UPDATED}
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 py-12 flex flex-col gap-8">

        {/* TL;DR */}
        <div
          className="p-6 md:p-8"
          style={{
            border: "3px solid #1A1A1A",
            boxShadow: "6px 6px 0px #A8E63D",
            backgroundColor: "#A8E63D",
          }}
        >
          <p
            className="text-lg font-black text-[#1A1A1A] uppercase tracking-wide mb-2"
            style={{ fontFamily: "'Archivo Black', sans-serif" }}
          >
            TL;DR — We collect absolutely nothing.
          </p>
          <p className="text-sm text-[#333] leading-relaxed">
            Lasts How Long? stores all your data locally in your browser. No data ever leaves your device. No accounts, no analytics, no tracking. That's it.
          </p>
        </div>

        {[
          {
            title: "1. Who We Are",
            body: (
              <>
                <p className="text-base text-[#444] leading-relaxed">
                  <strong>Lasts How Long?</strong> is a product made by{" "}
                  <strong>Nejo Studios</strong>. We build simple, privacy-first tools for everyday
                  use. This privacy policy applies specifically to the Lasts How Long? application.
                </p>
              </>
            ),
          },
          {
            title: "2. Data We Collect",
            body: (
              <>
                <p className="text-base text-[#444] leading-relaxed mb-3">
                  <strong>We collect zero personal data.</strong> Lasts How Long? is a fully
                  client-side application. Everything you enter — product names, quantities,
                  purchase dates, ran-out dates — is stored exclusively in your browser's{" "}
                  <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">localStorage</code>.
                </p>
                <p className="text-base text-[#444] leading-relaxed">
                  None of this data is ever transmitted to Nejo Studios, any third party, or any
                  server of any kind.
                </p>
              </>
            ),
          },
          {
            title: "3. Cookies & Tracking",
            body: (
              <p className="text-base text-[#444] leading-relaxed">
                We do not use cookies. We do not use analytics tools (e.g. Google Analytics,
                Mixpanel, Hotjar). We do not embed any third-party scripts that track you. The app
                uses only browser-native{" "}
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">localStorage</code> for
                persistence.
              </p>
            ),
          },
          {
            title: "4. Data Storage & Security",
            body: (
              <>
                <p className="text-base text-[#444] leading-relaxed mb-3">
                  Your data lives entirely on your own device. Because we never receive it, we
                  cannot lose it, leak it, or misuse it. The security of your data is governed
                  entirely by your browser and device.
                </p>
                <p className="text-base text-[#444] leading-relaxed">
                  We recommend using the <strong>Export Data</strong> feature on the Data
                  Management page to back up your entries periodically. Clearing your browser
                  history or site data will permanently erase your tracked items.
                </p>
              </>
            ),
          },
          {
            title: "5. Children's Privacy",
            body: (
              <p className="text-base text-[#444] leading-relaxed">
                Lasts How Long? does not collect personal information from anyone, including
                children under 13. Since no data is collected at all, COPPA and similar regulations
                are satisfied by design.
              </p>
            ),
          },
          {
            title: "6. Changes to This Policy",
            body: (
              <p className="text-base text-[#444] leading-relaxed">
                If we ever change this privacy policy (for example, if we introduce optional
                cloud sync in the future), we will update the "Last updated" date at the top of
                this page and make the changes obvious. We will never silently collect data.
              </p>
            ),
          },
          {
            title: "7. Contact",
            body: (
              <p className="text-base text-[#444] leading-relaxed">
                Questions about this policy? You can reach Nejo Studios at{" "}
                <strong>nejo.studios</strong>. We're a small independent studio and we take
                privacy seriously.
              </p>
            ),
          },
        ].map(({ title, body }) => (
          <div
            key={title}
            className="p-6 md:p-8 flex flex-col gap-3"
            style={{
              border: "3px solid #1A1A1A",
              boxShadow: "6px 6px 0px #1A1A1A",
              backgroundColor: "#fff",
            }}
          >
            <h2
              className="text-xl md:text-2xl font-black text-[#1A1A1A]"
              style={{ fontFamily: "'Archivo Black', sans-serif" }}
            >
              {title}
            </h2>
            {body}
          </div>
        ))}

        {/* Footer CTA */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <Link
            to="/"
            className="inline-block px-7 py-3 font-black uppercase tracking-widest text-[#F5F2EB] text-sm text-center transition-transform active:scale-95 hover:brightness-90"
            style={{
              fontFamily: "'Archivo Black', sans-serif",
              backgroundColor: "#2D6A2D",
              border: "3px solid #1A1A1A",
              boxShadow: "4px 4px 0px #1A1A1A",
            }}
          >
            ← Back to Tracker
          </Link>
          <Link
            to="/terms"
            className="inline-block px-7 py-3 font-black uppercase tracking-widest text-[#1A1A1A] text-sm text-center transition-transform active:scale-95 hover:brightness-90"
            style={{
              fontFamily: "'Archivo Black', sans-serif",
              backgroundColor: "#F5F2EB",
              border: "3px solid #1A1A1A",
              boxShadow: "4px 4px 0px #1A1A1A",
            }}
          >
            View Terms of Use →
          </Link>
        </div>
      </div>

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
