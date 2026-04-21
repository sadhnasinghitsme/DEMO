"use client";

import { useRouter } from "next/navigation";
import Card from "./components/Card";
import { solutions } from "./lib/solutions";

export default function Home() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-violet-50 to-indigo-50">

      {/* Background orbs */}
      <div className="absolute top-[-120px] left-[-120px] w-[450px] h-[450px] bg-violet-200 opacity-40 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute top-[5%] right-[-100px] w-[350px] h-[350px] bg-indigo-200 opacity-30 rounded-full blur-3xl animate-float animation-delay-2000 pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[15%] w-[500px] h-[500px] bg-purple-100 opacity-50 rounded-full blur-3xl animate-float animation-delay-4000 pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[300px] h-[300px] bg-blue-100 opacity-40 rounded-full blur-3xl animate-float animation-delay-2000 pointer-events-none" />

      <div className="relative z-10">
        {/* Header */}
        <header className="bg-white/70 backdrop-blur-md border-b border-violet-100 shadow-sm sticky top-0 z-20">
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
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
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
        <footer className="border-t border-violet-100 mt-16 py-8 text-center text-sm text-gray-400">
          © 2026 BizSolutions. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
