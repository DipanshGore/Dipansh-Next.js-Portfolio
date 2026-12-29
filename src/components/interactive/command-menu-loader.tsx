// src/components/interactive/command-menu-loader.tsx
"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const LazyCommandMenu = dynamic(
  () => import("./command-menu").then((mod) => mod.CommandMenu),
  { ssr: false }
);

/**
 * Defers loading `cmdk` until the user first presses Ctrl/Cmd + K (or clicks Search).
 */
export function CommandMenuLoader() {
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    if (activated) return;

    const handleFirstOpen = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setActivated(true);
      }
    };

    document.addEventListener("keydown", handleFirstOpen);
    return () => document.removeEventListener("keydown", handleFirstOpen);
  }, [activated]);

  if (!activated) return null;

  return <LazyCommandMenu defaultOpen />;
}
