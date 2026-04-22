"use client";

import React from "react";

export interface CardData {
  id: string;
  title: string;
  icon: React.ReactNode;
  color: string;
  gradient: string;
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
        group relative flex flex-col items-center justify-center gap-5 p-10
        rounded-2xl cursor-pointer text-center w-full
        transition-all duration-300 ease-in-out
        shadow-lg hover:shadow-2xl hover:scale-105 hover:-translate-y-1.5
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-400
        ${isSelected ? "bg-white scale-105 -translate-y-1.5" : "bg-white"}
      `}
    >
      {/* Gradient border via pseudo-layer */}
      <span
        aria-hidden="true"
        className={`
          pointer-events-none absolute inset-0 rounded-2xl
          transition-opacity duration-300
          ${isSelected
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-60"
          }
        `}
        style={{
          padding: "2px",
          background: isSelected
            ? `linear-gradient(135deg, var(--grad-from), var(--grad-to))`
            : `linear-gradient(135deg, var(--grad-from), var(--grad-to))`,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          // inject CSS vars per card
          // @ts-expect-error custom CSS vars
          "--grad-from": card.gradient.split(" ")[0],
          "--grad-to": card.gradient.split(" ")[1],
        }}
      />

      {/* Subtle glow behind icon when selected */}
      {isSelected && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl opacity-10 blur-xl"
          style={{ background: card.gradient.split(" ")[0] }}
        />
      )}

      {/* Icon */}
      <div
        className={`
          relative w-20 h-20 rounded-2xl flex items-center justify-center text-4xl
          transition-all duration-300
          shadow-md group-hover:shadow-lg
          ${isSelected ? `${card.color} text-white scale-110` : `${card.color} text-white`}
        `}
      >
        {card.icon}
      </div>

      {/* Title */}
      <span
        className={`
          relative text-base font-bold tracking-tight transition-colors duration-300
          ${isSelected ? "text-indigo-700" : "text-gray-800 group-hover:text-indigo-600"}
        `}
      >
        {card.title}
      </span>

      {/* Selected badge */}
      <span
        className={`
          relative text-xs font-semibold px-3 py-1 rounded-full
          transition-all duration-300
          ${isSelected
            ? "opacity-100 translate-y-0 bg-indigo-100 text-indigo-600"
            : "opacity-0 translate-y-1 bg-indigo-100 text-indigo-600"
          }
        `}
      >
        ✓ Selected
      </span>
    </button>
  );
}
   