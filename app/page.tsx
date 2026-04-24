"use client";

import { useState } from "react";
import Card from "./components/Card";
import SolutionModal from "./components/SolutionModal";
import { solutions, SolutionData } from "./lib/solutions";

export default function Home() {
  const [selected, setSelected] = useState<SolutionData | null>(null);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white">

      {/* ── Grid lines ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="h-full w-full grid-bg" />
      </div>

      {/* ── TOP-LEFT: green blob (matches reference) ── */}
      <div
        className="absolute top-[-60px] left-[-80px] w-[380px] h-[380px] rounded-full pointer-events-none animate-blob"
        style={{
          background: "radial-gradient(ellipse at 40% 40%, #4ade80 0%, #22c55e 50%, #86efac 100%)",
          filter: "blur(70px)",
          opacity: 0.45,
        }}
      />

      {/* ── RIGHT: large teal-cyan-green organic blob ── */}
      <div
        className="absolute top-[-40px] right-[-80px] w-[580px] h-[580px] rounded-full pointer-events-none animate-blob animation-delay-2000"
        style={{
          background: "radial-gradient(ellipse at 55% 45%, #2dd4bf 0%, #06b6d4 30%, #22d3ee 55%, #4ade80 85%, #3b82f6 100%)",
          filter: "blur(65px)",
          opacity: 0.40,
        }}
      />

      {/* ── BOTTOM-LEFT: purple-blue blob ── */}
      <div
        className="absolute bottom-[5%] left-[-60px] w-[320px] h-[320px] rounded-full pointer-events-none animate-float animation-delay-4000"
        style={{
          background: "radial-gradient(ellipse at 40% 60%, #7c3aed 0%, #6366f1 40%, #38bdf8 100%)",
          filter: "blur(60px)",
          opacity: 0.38,
        }}
      />

      {/* ── Small floating accent dots ── */}
      {/* Top-right purple dot (matches reference) */}
      <div
        className="absolute top-[10%] right-[14%] w-7 h-7 rounded-full pointer-events-none animate-float animation-delay-2000"
        style={{ background: "radial-gradient(circle, #a855f7, #6366f1)", opacity: 0.85, filter: "blur(1px)" }}
      />
      {/* Bottom-left blue-purple blob shape */}
      <div
        className="absolute bottom-[18%] left-[3%] w-14 h-14 rounded-full pointer-events-none animate-float animation-delay-4000"
        style={{ background: "radial-gradient(circle at 40% 40%, #818cf8 0%, #7c3aed 60%, #38bdf8 100%)", opacity: 0.75, filter: "blur(2px)" }}
      />
      {/* Small teal ring */}
      <div className="absolute top-[40%] right-[5%] w-6 h-6 rounded-full border-2 border-teal-400 opacity-50 animate-float pointer-events-none" />
      {/* Tiny green dot */}
      <div className="absolute top-[65%] right-[20%] w-3 h-3 rounded-full bg-green-400 opacity-60 animate-float animation-delay-2000 pointer-events-none" />

      <div className="relative z-10 overflow-hidden">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                B
              </div>
              <span className="text-lg font-bold text-gray-900">BizSolutions</span>
            </div>
            <nav className="hidden sm:flex items-center gap-6 text-sm text-gray-600">
              <a href="#solutions" className="hover:text-violet-600 transition-colors">Solutions</a>
              <a href="#contact" className="hover:text-violet-600 transition-colors">Contact</a>
              <a href="/features" className="hover:text-violet-600 transition-colors">Features</a>
              <a
                href="/book-demo"
                className="px-4 py-2 bg-violet-600 text-white rounded-xl font-semibold text-sm hover:bg-violet-700 hover:shadow-md hover:scale-[1.02] transition-all duration-200"
              >
                Book a Demo
              </a>
            </nav>
          </div>
        </header>

        <main className="space-y-14">
          {/* ── Hero — matched gradient + contained image ── */}
          <section
            className="relative w-full min-h-[580px] flex items-center overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #dce8f8 0%, #d0e4f8 20%, #c8dff5 40%, #bdd8f2 60%, #b0d0ee 80%, #a8c8ec 100%)",
            }}
          >
            {/* Right side: image fills naturally, no blend mode */}
            <div className="absolute right-0 top-0 bottom-0 w-[62%] hidden md:block pointer-events-none">
              {/* Left fade matching the hero gradient */}
              <div
                className="absolute left-0 top-0 bottom-0 w-48 z-10"
                style={{
                  background: "linear-gradient(to right, #d0e4f8, transparent)",
                }}
              />
              <img
                src="/heroman.png 3.png"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover object-left-top"
              />
            </div>

            {/* Left: text content */}
            <div className="relative z-20 max-w-6xl mx-auto px-6 sm:px-10 w-full py-20">
              <div className="max-w-[420px] space-y-6">
                <span className="inline-block text-xs font-semibold text-gray-500 uppercase tracking-widest">
                  Creative solution for every business.
                </span>
                <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 leading-[1.1]">
                  The right
                  <br />
                  software
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-400">
                    for your
                  </span>
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">
                    business.
                  </span>
                </h1>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                  Explore tailored solutions built for your industry. Click a card below to preview.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href="#solutions"
                    className="px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-gray-700 transition-colors flex items-center gap-2 shadow-md"
                  >
                    Discover more →
                  </a>
                  <a
                    href="#solutions"
                    className="px-6 py-3 border border-gray-400 text-gray-700 bg-white/50 rounded-xl font-semibold text-sm hover:bg-white/70 transition-colors"
                  >
                    Get started now
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Cards Grid */}
          <section id="solutions" className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {solutions.map((card) => (
                <div key={card.id} className="relative rounded-2xl transition-all duration-300">
                  <Card
                    card={card}
                    isSelected={selected?.id === card.id}
                    onClick={(c) => setSelected(solutions.find(s => s.id === c.id) ?? null)}
                  />
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-gray-400 mt-6">
              👆 Click any card to preview the solution
            </p>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-100 mt-16 py-8 text-center text-sm text-gray-400">
          © 2026 BizSolutions. All rights reserved.
        </footer>
      </div>

      {/* Solution Modal */}
      <SolutionModal solution={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
