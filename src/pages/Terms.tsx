import React from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";

const LAST_UPDATED = "June 2025";

export default function Terms() {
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
            Terms of Use
          </h1>
          <p className="text-[#A8E63D] text-sm mt-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Last updated: {LAST_UPDATED}
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 py-12 flex flex-col gap-8">

        {/* Intro */}
        <div
          className="p-6 md:p-8"
          style={{
            border: "3px solid #1A1A1A",
            boxShadow: "6px 6px 0px #1A1A1A",
            backgroundColor: "#fff",
          }}
        >
          <p className="text-base text-[#444] leading-relaxed">
            Welcome to <strong>Lasts How Long?</strong>, a product of{" "}
            <strong>Nejo Studios</strong>. By using this application, you agree to the following
            simple terms. Because this app collects no data and runs entirely in your browser,
            these terms are intentionally short and straightforward.
          </p>
        </div>

        {[
          {
            title: "1. Acceptance of Terms",
            body: (
              <p className="text-base text-[#444] leading-relaxed">
                By accessing or using Lasts How Long?, you agree to be bound by these Terms of
                Use. If you do not agree with any part of these terms, please do not use the
                application.
              </p>
            ),
          },
          {
            title: "2. About the App",
            body: (
              <p className="text-base text-[#444] leading-relaxed">
                Lasts How Long? is a free, personal consumption tracker built by Nejo Studios. It
                is designed to help individuals log household products and track how long they last.
                The app operates entirely client-side — all data is stored locally in your browser
                using <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">localStorage</code>.
                No data is ever sent to Nejo Studios or any third party.
              </p>
            ),
          },
          {
            title: "3. Permitted Use",
            body: (
              <>
                <p className="text-base text-[#444] leading-relaxed mb-3">
                  You may use Lasts How Long? for personal, non-commercial purposes. You agree not
                  to:
                </p>
                <ul className="list-none flex flex-col gap-2">
                  {[
                    "Attempt to reverse engineer, copy, or redistribute the application without permission.",
                    "Use the application for any unlawful purpose.",
                    "Misrepresent your affiliation with Nejo Studios.",
                  ].map((item) => (
                    <li key={item} className="flex gap-2 items-start text-base text-[#444]">
                      <span
                        className="mt-1 shrink-0 w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: "#A8E63D", border: "2px solid #1A1A1A" }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            ),
          },
          {
            title: "4. Intellectual Property",
            body: (
              <p className="text-base text-[#444] leading-relaxed">
                Lasts How Long? and all associated branding, design, and code are the intellectual
                property of <strong>Nejo Studios</strong>. The name "Lasts How Long?", the Nejo
                Studios name, and all related assets may not be used without prior written consent.
              </p>
            ),
          },
          {
            title: "5. Your Data",
            body: (
              <p className="text-base text-[#444] leading-relaxed">
                You own your data completely. Since all data is stored locally in your browser, Nejo
                Studios has no access to it, no ability to back it up on your behalf, and no
                liability for any data loss resulting from browser clearing, device changes, or
                other local storage events. We strongly recommend using the Export feature
                regularly.
              </p>
            ),
          },
          {
            title: "6. Disclaimer of Warranties",
            body: (
              <p className="text-base text-[#444] leading-relaxed">
                Lasts How Long? is provided <strong>"as is"</strong> without warranties of any
                kind, express or implied. Nejo Studios does not guarantee that the application will
                be error-free, uninterrupted, or suitable for any particular purpose. Use it at
                your own discretion.
              </p>
            ),
          },
          {
            title: "7. Limitation of Liability",
            body: (
              <p className="text-base text-[#444] leading-relaxed">
                To the fullest extent permitted by law, Nejo Studios shall not be liable for any
                indirect, incidental, or consequential damages arising from your use of Lasts How
                Long?, including but not limited to loss of data, loss of profits, or any other
                intangible losses.
              </p>
            ),
          },
          {
            title: "8. Changes to These Terms",
            body: (
              <p className="text-base text-[#444] leading-relaxed">
                Nejo Studios reserves the right to update these Terms of Use at any time. Changes
                will be reflected by an updated "Last updated" date at the top of this page.
                Continued use of the application after changes constitutes acceptance of the revised
                terms.
              </p>
            ),
          },
          {
            title: "9. Contact",
            body: (
              <p className="text-base text-[#444] leading-relaxed">
                Questions about these terms? Reach out to Nejo Studios at{" "}
                <strong>nejo.studios</strong>. We're a small, independent studio — we're happy to
                chat.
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
            to="/privacy"
            className="inline-block px-7 py-3 font-black uppercase tracking-widest text-[#1A1A1A] text-sm text-center transition-transform active:scale-95 hover:brightness-90"
            style={{
              fontFamily: "'Archivo Black', sans-serif",
              backgroundColor: "#F5F2EB",
              border: "3px solid #1A1A1A",
              boxShadow: "4px 4px 0px #1A1A1A",
            }}
          >
            View Privacy Policy →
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
