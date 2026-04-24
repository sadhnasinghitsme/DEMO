"use client";

import Link from "next/link";
import { useState } from "react";

const features = [
  {
    id: 1,
    title: "Smart automation",
    description:
      "Automate repetitive tasks and workflows with intelligent triggers, saving your team hours every week.",
    accentColor: "#3b82f6",
    dotCount: 1,
    buttonLabel: "MORE INFO",
    buttonStyle: "blue",
    illustration: "automation",
  },
  {
    id: 2,
    title: "Real-time analytics",
    description:
      "Get instant insights with live dashboards, custom reports, and data visualizations built for your industry.",
    accentColor: "#3b82f6",
    dotCount: 2,
    buttonLabel: "MORE INFO",
    buttonStyle: "blue",
    illustration: "analytics",
  },
  {
    id: 3,
    title: "Limited offer!",
    description:
      "Get 3 months free when you sign up before the end of this month. No credit card required.",
    accentColor: "#10b981",
    dotCount: 3,
    buttonLabel: "CLAIM NOW",
    buttonStyle: "green",
    illustration: "offer",
  },
  {
    id: 4,
    title: "AI-Powered Insights",
    description:
      "Our AI engine learns your business patterns and surfaces actionable recommendations automatically.",
    accentColor: "#8b5cf6",
    dotCount: 2,
    buttonLabel: "MORE INFO",
    buttonStyle: "blue",
    illustration: "analytics",
  },
  {
    id: 5,
    title: "Team Collaboration",
    description:
      "Built-in tools for teams — assign tasks, share updates, and track progress all in one place.",
    accentColor: "#f59e0b",
    dotCount: 1,
    buttonLabel: "MORE INFO",
    buttonStyle: "blue",
    illustration: "automation",
  },
  {
    id: 6,
    title: "Enterprise Security",
    description:
      "Bank-grade encryption, role-based access control, and full audit logs keep your data safe.",
    accentColor: "#14b8a6",
    dotCount: 3,
    buttonLabel: "MORE INFO",
    buttonStyle: "blue",
    illustration: "offer",
  },
];

// Automation illustration — form with checkboxes
function AutomationIllustration() {
  return (
    <svg viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {/* Background dots */}
      <circle cx="30" cy="20" r="2" fill="#c7d2fe" opacity="0.6" />
      <circle cx="190" cy="20" r="2" fill="#c7d2fe" opacity="0.6" />
      <circle cx="30" cy="140" r="2" fill="#c7d2fe" opacity="0.6" />
      <circle cx="190" cy="140" r="2" fill="#c7d2fe" opacity="0.6" />
      <circle cx="110" cy="10" r="1.5" fill="#a5b4fc" opacity="0.5" />

      {/* Main card */}
      <rect x="55" y="25" width="110" height="110" rx="10" fill="white" stroke="#e0e7ff" strokeWidth="1.5" />

      {/* AB label row */}
      <rect x="68" y="38" width="22" height="14" rx="3" fill="#e0e7ff" />
      <text x="72" y="49" fontSize="8" fill="#6366f1" fontWeight="bold">AB</text>
      <rect x="96" y="41" width="30" height="4" rx="2" fill="#e0e7ff" />
      <rect x="96" y="48" width="20" height="3" rx="1.5" fill="#e0e7ff" opacity="0.6" />

      {/* Checkbox row 1 — red X */}
      <rect x="68" y="60" width="12" height="12" rx="3" fill="#fee2e2" stroke="#fca5a5" strokeWidth="1" />
      <line x1="71" y1="63" x2="77" y2="69" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="77" y1="63" x2="71" y2="69" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="84" y="63" width="40" height="3" rx="1.5" fill="#e0e7ff" />
      <rect x="84" y="69" width="28" height="2.5" rx="1.25" fill="#e0e7ff" opacity="0.5" />

      {/* Checkbox row 2 — green check */}
      <rect x="68" y="78" width="12" height="12" rx="3" fill="#d1fae5" stroke="#6ee7b7" strokeWidth="1" />
      <polyline points="70,84 73,87 78,81" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="84" y="81" width="44" height="3" rx="1.5" fill="#e0e7ff" />
      <rect x="84" y="87" width="32" height="2.5" rx="1.25" fill="#e0e7ff" opacity="0.5" />

      {/* Progress bar */}
      <rect x="68" y="100" width="84" height="6" rx="3" fill="#e0e7ff" />
      <rect x="68" y="100" width="52" height="6" rx="3" fill="#818cf8" />

      {/* + icon bottom-left of card */}
      <text x="62" y="148" fontSize="16" fill="#818cf8" opacity="0.5" fontWeight="bold">+</text>

      {/* Small floating dots */}
      <circle cx="175" cy="80" r="3" fill="#a5b4fc" opacity="0.5" />
      <circle cx="45" cy="90" r="2.5" fill="#c7d2fe" opacity="0.4" />
    </svg>
  );
}

// Analytics illustration — document with chart/timer
function AnalyticsIllustration() {
  return (
    <svg viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <circle cx="30" cy="20" r="2" fill="#c7d2fe" opacity="0.6" />
      <circle cx="190" cy="20" r="2" fill="#c7d2fe" opacity="0.6" />
      <circle cx="30" cy="140" r="2" fill="#c7d2fe" opacity="0.6" />
      <circle cx="190" cy="140" r="2" fill="#c7d2fe" opacity="0.6" />

      {/* Document card */}
      <rect x="65" y="22" width="90" height="116" rx="10" fill="white" stroke="#e0e7ff" strokeWidth="1.5" />

      {/* Timer / clock icon */}
      <circle cx="110" cy="65" r="22" fill="#f0f4ff" stroke="#c7d2fe" strokeWidth="1.5" />
      <circle cx="110" cy="65" r="3" fill="#6366f1" />
      {/* Clock hands */}
      <line x1="110" y1="65" x2="110" y2="50" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
      <line x1="110" y1="65" x2="120" y2="68" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" />
      {/* Clock ticks */}
      <line x1="110" y1="45" x2="110" y2="48" stroke="#c7d2fe" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="110" y1="82" x2="110" y2="85" stroke="#c7d2fe" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="90" y1="65" x2="93" y2="65" stroke="#c7d2fe" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="127" y1="65" x2="130" y2="65" stroke="#c7d2fe" strokeWidth="1.5" strokeLinecap="round" />

      {/* Lines below clock */}
      <rect x="78" y="96" width="64" height="4" rx="2" fill="#e0e7ff" />
      <rect x="84" y="104" width="52" height="3" rx="1.5" fill="#e0e7ff" opacity="0.6" />
      <rect x="90" y="111" width="40" height="3" rx="1.5" fill="#e0e7ff" opacity="0.4" />

      {/* Wavy line at bottom of doc */}
      <path d="M78 124 Q88 120 98 124 Q108 128 118 124 Q128 120 138 124" stroke="#c7d2fe" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Floating dots */}
      <circle cx="170" cy="55" r="3.5" fill="#a5b4fc" opacity="0.45" />
      <circle cx="48" cy="100" r="2.5" fill="#c7d2fe" opacity="0.4" />
      <circle cx="175" cy="115" r="2" fill="#c7d2fe" opacity="0.35" />
    </svg>
  );
}

// Offer illustration — growth chart with badge
function OfferIllustration() {
  return (
    <svg viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <circle cx="30" cy="20" r="2" fill="#c7d2fe" opacity="0.6" />
      <circle cx="190" cy="20" r="2" fill="#c7d2fe" opacity="0.6" />
      <circle cx="30" cy="140" r="2" fill="#c7d2fe" opacity="0.6" />
      <circle cx="190" cy="140" r="2" fill="#c7d2fe" opacity="0.6" />

      {/* Main card */}
      <rect x="60" y="22" width="100" height="116" rx="10" fill="white" stroke="#e0e7ff" strokeWidth="1.5" />

      {/* Triangle / growth arrow */}
      <polygon points="110,45 85,100 135,100" fill="none" stroke="#10b981" strokeWidth="2" strokeLinejoin="round" />
      <line x1="110" y1="45" x2="110" y2="100" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />

      {/* Horizontal base line */}
      <line x1="75" y1="100" x2="145" y2="100" stroke="#d1fae5" strokeWidth="1.5" />

      {/* "3 months free" badge */}
      <rect x="82" y="108" width="56" height="16" rx="8" fill="#d1fae5" />
      <text x="110" y="120" fontSize="7.5" fill="#059669" fontWeight="bold" textAnchor="middle">3 months free</text>

      {/* Orange dot accent top-right of card */}
      <circle cx="148" cy="30" r="5" fill="#fb923c" opacity="0.85" />

      {/* Floating dots */}
      <circle cx="170" cy="70" r="3" fill="#a5b4fc" opacity="0.4" />
      <circle cx="45" cy="85" r="2.5" fill="#c7d2fe" opacity="0.4" />
    </svg>
  );
}

function getIllustration(type: string) {
  if (type === "automation") return <AutomationIllustration />;
  if (type === "analytics") return <AnalyticsIllustration />;
  return <OfferIllustration />;
}

function DotIndicator({ count, color }: { count: number; color: string }) {
  return (
    <div className="flex items-center gap-1.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className="rounded-full"
          style={{
            width: i === 0 ? "18px" : "6px",
            height: "6px",
            backgroundColor: i < count ? color : "#e5e7eb",
          }}
        />
      ))}
    </div>
  );
}

export default function FeaturesPage() {
  const [scrollIdx, setScrollIdx] = useState(0);
  const visibleCount = 3;
  const maxScroll = features.length - visibleCount;

  const scrollLeft = () => setScrollIdx((i) => Math.max(0, i - 1));
  const scrollRight = () => setScrollIdx((i) => Math.min(maxScroll, i + 1));

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#e2e5ed" }}>
      {/* Navbar */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">B</div>
            <span className="text-lg font-bold text-gray-900">BizSolutions</span>
          </Link>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-gray-600">
            <Link href="/#solutions" className="hover:text-violet-600 transition-colors">Solutions</Link>
            <Link href="/#contact" className="hover:text-violet-600 transition-colors">Contact</Link>
            <Link href="/features" className="text-violet-600 font-semibold">Features</Link>
            <Link
              href="/book-demo"
              className="px-4 py-2 bg-violet-600 text-white rounded-xl font-semibold text-sm hover:bg-violet-700 hover:shadow-md hover:scale-[1.02] transition-all duration-200"
            >
              Book a Demo
            </Link>
          </nav>
          <Link href="/" className="sm:hidden text-sm text-gray-500 hover:text-violet-600 transition-colors">← Home</Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-14">

        {/* Page header */}
        <div className="text-center mb-14 space-y-3">
          <span className="inline-block text-[11px] font-semibold text-gray-500 border border-gray-300 bg-white/70 px-4 py-1.5 rounded-full tracking-wide">
            Everything you need
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-400">
              Features
            </span>
          </h1>
          <p className="text-gray-500 text-sm max-w-sm mx-auto leading-relaxed">
            Powerful tools designed to help your business grow faster, smarter, and more securely.
          </p>
        </div>

        {/* Cards carousel */}
        <div className="relative flex items-center gap-3">

          {/* Left arrow */}
          <button
            onClick={scrollLeft}
            disabled={scrollIdx === 0}
            className="flex-shrink-0 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-gray-400 hover:text-gray-700 hover:shadow-lg transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed z-10 text-lg"
            aria-label="Scroll left"
          >
            ‹
          </button>

          {/* Cards viewport */}
          <div className="flex-1 overflow-hidden py-10">
            <div
              className="flex gap-5 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(calc(-${scrollIdx} * (100% / ${visibleCount} + ${(5 * (visibleCount - 1)) / visibleCount}px)))`,
              }}
            >
              {features.map((feature, idx) => {
                // Middle card in the current visible window is elevated
                const relIdx = idx - scrollIdx;
                const isElevated = relIdx === 1;

                return (
                  <div
                    key={feature.id}
                    className={`relative flex-shrink-0 group ${isElevated ? "z-10" : "z-0"}`}
                    style={{
                      width: `calc(${100 / visibleCount}% - ${(5 * (visibleCount - 1)) / visibleCount}px)`,
                    }}
                  >
                    <div
                      className={`bg-white rounded-2xl shadow-md overflow-hidden flex flex-col transition-all duration-500
                        ${isElevated ? "-translate-y-6 scale-[1.08] shadow-2xl z-10" : "hover:-translate-y-2 hover:shadow-xl"}
                      `}
                    >
                      {/* Illustration area */}
                      <div
                        className="relative w-full overflow-hidden"
                        style={{
                          height: "180px",
                          background: "linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)",
                        }}
                      >
                        {getIllustration(feature.illustration)}
                      </div>

                      {/* Card body */}
                      <div className="flex flex-col flex-1 px-5 pt-4 pb-5 gap-3">
                        {/* Dot indicators */}
                        <DotIndicator count={feature.dotCount} color={feature.accentColor} />

                        {/* Title */}
                        <h3 className="font-bold text-gray-900 text-[15px] leading-snug">
                          {feature.title}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-400 text-xs leading-relaxed flex-1">
                          {feature.description}
                        </p>

                        {/* CTA button */}
                        <button
                          className="mt-auto w-full py-2.5 rounded-lg text-white text-xs font-bold tracking-widest uppercase transition-all duration-200 hover:opacity-90 hover:shadow-md"
                          style={{
                            backgroundColor:
                              feature.buttonStyle === "green" ? "#10b981" : "#1d6ff3",
                          }}
                        >
                          {feature.buttonLabel}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right arrow */}
          <button
            onClick={scrollRight}
            disabled={scrollIdx >= maxScroll}
            className="flex-shrink-0 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-gray-400 hover:text-gray-700 hover:shadow-lg transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed z-10 text-lg"
            aria-label="Scroll right"
          >
            ›
          </button>
        </div>

        {/* Scroll progress dots */}
        <div className="mt-4 flex justify-center gap-2">
          {Array.from({ length: maxScroll + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setScrollIdx(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === scrollIdx ? "20px" : "8px",
                height: "8px",
                backgroundColor: i === scrollIdx ? "#6b7280" : "#d1d5db",
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center space-y-4">
          <p className="text-gray-500 text-sm">Ready to get started?</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/book-demo"
              className="px-6 py-3 text-white rounded-xl font-semibold text-sm hover:opacity-90 hover:shadow-lg hover:scale-[1.02] transition-all duration-200 shadow-md"
              style={{ backgroundColor: "#7c3aed" }}
            >
              Book a Free Demo →
            </Link>
            <Link
              href="/"
              className="px-6 py-3 border border-gray-300 text-gray-700 bg-white rounded-xl font-semibold text-sm hover:bg-gray-50 transition-colors"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-200 mt-16 py-8 text-center text-sm text-gray-400">
        © 2026 BizSolutions. All rights reserved.
      </footer>
    </div>
  );
}
