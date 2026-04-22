"use client";

import { useRouter } from "next/navigation";
import Card from "./components/Card";
import { solutions } from "./lib/solutions";

export default function Home() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f8f9fb]">

      {/* ── Vertical grid lines (subtle, like reference) ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="h-full w-full grid-bg" />
      </div>

      {/* ── Main teal-blue-green organic blob — right side ── */}
      <div
        className="absolute top-[-80px] right-[-120px] w-[620px] h-[620px] rounded-full pointer-events-none animate-blob"
        style={{
          background: "radial-gradient(ellipse at 60% 40%, #2dd4bf 0%, #06b6d4 35%, #22c55e 65%, #3b82f6 100%)",
          filter: "blur(72px)",
          opacity: 0.35,
        }}
      />
      {/* Secondary smaller blob — bottom right */}
      <div
        className="absolute bottom-[5%] right-[10%] w-[320px] h-[320px] rounded-full pointer-events-none animate-blob animation-delay-2000"
        style={{
          background: "radial-gradient(ellipse, #0ea5e9 0%, #14b8a6 60%, #86efac 100%)",
          filter: "blur(60px)",
          opacity: 0.25,
        }}
      />
      {/* Faint left accent blob */}
      <div
        className="absolute bottom-[20%] left-[-80px] w-[280px] h-[280px] rounded-full pointer-events-none animate-float animation-delay-4000"
        style={{
          background: "radial-gradient(ellipse, #818cf8 0%, #c4b5fd 100%)",
          filter: "blur(64px)",
          opacity: 0.18,
        }}
      />

      {/* ── Floating abstract elements (small decorative shapes) ── */}
      {/* Top-right small teal dot */}
      <div className="absolute top-[8%] right-[18%] w-5 h-5 rounded-full bg-teal-400 opacity-60 animate-float pointer-events-none shadow-lg shadow-teal-300" />
      {/* Mid-right ring */}
      <div className="absolute top-[35%] right-[6%] w-8 h-8 rounded-full border-2 border-cyan-400 opacity-40 animate-float animation-delay-2000 pointer-events-none" />
      {/* Bottom-left small green dot */}
      <div className="absolute bottom-[28%] left-[8%] w-4 h-4 rounded-full bg-green-400 opacity-50 animate-float animation-delay-4000 pointer-events-none shadow-md shadow-green-300" />
      {/* Top-left small indigo square */}
      <div className="absolute top-[22%] left-[5%] w-3 h-3 rounded bg-indigo-400 opacity-40 rotate-12 animate-float animation-delay-2000 pointer-events-none" />
      {/* Center-right small blue diamond */}
      <div className="absolute top-[55%] right-[22%] w-3 h-3 bg-blue-400 opacity-35 rotate-45 animate-float pointer-events-none" />

      <div className="relative z-10">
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
            </nav>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-14">
          {/* Hero */}
          <section className="text-center space-y-5 pt-4">
            <span className="inline-block text-xs font-semibold text-violet-600 bg-violet-100 px-3 py-1 rounded-full uppercase tracking-wider">
              Industry Solutions
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
              The right software for
              <br />
              <span className="text-violet-600">your business</span>
            </h1>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Explore tailored solutions built for your industry. Click a card to see the full details.
            </p>
          </section>

          {/* Cards Grid */}
          <section id="solutions">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {solutions.map((card) => (
                <div
                  key={card.id}
                  className="relative rounded-2xl transition-all duration-300"
                >
                  <Card
                    card={card}
                    isSelected={false}
                    onClick={() => router.push(`/solutions/${card.id}`)}
                  />
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-gray-400 mt-6">
              👆 Click any card to explore the full solution
            </p>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-100 mt-16 py-8 text-center text-sm text-gray-400">
          © 2026 BizSolutions. All rights reserved.
        </footer>
      </div>
    </div>
  ); 
}
