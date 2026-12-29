// src/components/ui/spotlight-card.tsx
"use client";

import type { MouseEvent, ReactNode } from "react";

const SPOTLIGHT_COLORS = {
  emerald: "rgba(16, 185, 129, 0.14)",
  blue: "rgba(59, 130, 246, 0.14)",
  purple: "rgba(168, 85, 247, 0.14)",
} as const;

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  color?: keyof typeof SPOTLIGHT_COLORS;
}

/**
 * Surface wrapper that tracks pointer position via CSS custom properties
 * to cast a GPU-composited radial spotlight with zero animation-library overhead.
 */
export function SpotlightCard({
  children,
  className = "",
  color = "emerald",
}: SpotlightCardProps) {
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group/spotlight relative overflow-hidden ${className}`}
    >
      {/* Cursor-tracking radial glow */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(420px circle at var(--mx, -400px) var(--my, -400px), ${SPOTLIGHT_COLORS[color]}, transparent 75%)`,
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover/spotlight:opacity-100 transition-opacity duration-300"
      />

      {children}
    </div>
  );
}
