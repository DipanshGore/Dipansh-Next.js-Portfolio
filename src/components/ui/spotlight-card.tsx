// src/components/ui/spotlight-card.tsx
"use client";

import { MouseEvent, ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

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
 * Surface wrapper that tracks pointer position to cast a GPU-composited radial spotlight.
 */
export function SpotlightCard({
  children,
  className = "",
  color = "emerald",
}: SpotlightCardProps) {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${SPOTLIGHT_COLORS[color]}, transparent 75%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group/spotlight relative overflow-hidden ${className}`}
    >
      {/* Cursor-tracking radial glow */}
      <motion.div
        aria-hidden="true"
        style={{ background }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover/spotlight:opacity-100 transition-opacity duration-300"
      />

      {children}
    </div>
  );
}
