"use client";

import React from "react";

export interface CardData {
  id: string;
  title: string;
  icon: React.ReactNode;
  color: string;
  gradient: string;
  tagline?: string;
  miniFeatures?: string[];
  tag?: string;
  stat?: string;
}

interface CardProps {
  card: CardData;
  isSelected: boolean;
  onClick: (card: CardData) => void;
}

export default function Card({ card, isSelected, onClick }: CardProps) {
  return (
    <button
      onClick={() => onClick(card)}
      aria-pressed={isSelected}
      className={`
        group relative flex flex-col items-start gap-4 p-6
        rounded-2xl cursor-pointer text-left w-full
        transition-all duration-300 ease-in-out
        shadow-md hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-400
        bg-white
        ${isSelected ? "scale-[1.03] -translate-y-1 shadow-xl" : ""}
      `}
    >
      {/* Gradient border */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300
          ${isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-70"}`}
        style={{
          padding: "2px",
          background: `linear-gradient(135deg, ${card.gradient.split(" ")[0]}, ${card.gradient.split(" ")[1]})`,
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Glow behind icon */}
      <span
        aria-hidden="true"
        className="absolute top-4 left-4 w-16 h-16 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl"
        style={{ background: card.gradient.split(" ")[0] }}
      />

      {/* Top row: icon + tag */}
      <div className="relative flex items-start justify-between w-full">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl
          shadow-md group-hover:scale-110 transition-transform duration-300
          ${card.color} text-white`}>
          {card.icon}
        </div>
        {card.tag && (
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide
            ${card.tag === "Popular" ? "bg-orange-100 text-orange-600" :
              card.tag === "New" ? "bg-green-100 text-green-600" :
              "bg-violet-100 text-violet-600"}`}>
            {card.tag}
          </span>
        )}
      </div>

      {/* Title */}
      <div className="relative space-y-1 w-full">
        <h3 className={`text-base font-bold tracking-tight transition-colors duration-300
          ${isSelected ? "text-indigo-700" : "text-gray-900 group-hover:text-indigo-600"}`}>
          {card.title}
        </h3>

        {/* Tagline */}
        {card.tagline && (
          <p className="text-xs text-gray-500 leading-relaxed">{card.tagline}</p>
        )}
      </div>

      {/* Mini features */}
      {card.miniFeatures && card.miniFeatures.length > 0 && (
        <ul className="relative space-y-1 w-full">
          {card.miniFeatures.map((f, i) => (
            <li key={i} className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className={`w-1 h-1 rounded-full flex-shrink-0`}
                style={{ background: card.gradient.split(" ")[0] }} />
              {f}
            </li>
          ))}
        </ul>
      )}

      {/* Bottom row: stat + CTA */}
      <div className="relative flex items-center justify-between w-full pt-1 border-t border-gray-100 mt-auto">
        {card.stat ? (
          <span className="text-[11px] text-gray-400 font-medium">{card.stat}</span>
        ) : <span />}
        <span className={`text-xs font-semibold transition-colors duration-200
          ${isSelected ? "text-indigo-600" : "text-gray-400 group-hover:text-indigo-500"}`}>
          Explore →
        </span>
      </div>
    </button>
  );
}
