// src/components/layout/navbar.tsx
"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { Search, Terminal, User, Mail } from "lucide-react";

const emptySubscribe = () => () => { };
const SCROLL_DELTA_THRESHOLD = 8;

const NAV_LINKS = [
  { name: "Projects", id: "projects", href: "#projects", icon: Terminal },
  { name: "About", id: "about", href: "#about", icon: User },
  { name: "Contact", id: "contact", href: "#contact", icon: Mail },
] as const;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const lastScrollY = useRef(0);
  const isMac = useSyncExternalStore(
    emptySubscribe,
    () => navigator.userAgent.toUpperCase().includes("MAC"),
    () => false
  );

  // Detect scroll direction to auto-hide on scroll down and reveal on scroll up
  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = Math.max(window.scrollY, 0);
      setIsScrolled(currentScrollY > 20);

      if (currentScrollY <= 80) {
        setIsVisible(true);
        setActiveSection(null);
        lastScrollY.current = currentScrollY;
        return;
      }

      const delta = currentScrollY - lastScrollY.current;
      if (Math.abs(delta) < SCROLL_DELTA_THRESHOLD) {
        return;
      }

      setIsVisible(delta < 0);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track which primary section is active in the viewport
  useEffect(() => {
    const elements = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Programmatically dispatch the keystroke to trigger your existing cmdk menu
  const openCommandMenu = () => {
    const event = new KeyboardEvent("keydown", {
      key: "k",
      metaKey: isMac,
      ctrlKey: !isMac,
      bubbles: true,
    });
    document.dispatchEvent(event);
  };

  return (
    <header
      onFocusCapture={() => setIsVisible(true)}
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none transition-all duration-300 ease-out ${isScrolled ? "py-2" : "py-4"
        } ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
    >
      <nav
        className={`flex items-center justify-between gap-4 px-4 py-2.5 rounded-2xl border transition-all duration-300 w-full max-w-4xl ${isVisible ? "pointer-events-auto" : "pointer-events-none"
          } ${isScrolled
            ? "bg-zinc-900/70 border-zinc-800/80 shadow-2xl shadow-black/50 backdrop-blur-md"
            : "bg-zinc-900/40 border-zinc-800/40 backdrop-blur-sm"
          }`}
      >
        {/* Logo / Brand */}
        <a
          href="#"
          className="flex items-center gap-2 text-white font-bold tracking-tighter text-lg shrink-0 hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-lg bg-linear-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-zinc-950">
            D
          </div>
          <span className="hidden sm:block">Dipansh.</span>
        </a>

        {/* Center Navigation Links (Hidden on Mobile) */}
        <div className="hidden md:flex items-center gap-1 bg-zinc-950/50 p-1 rounded-xl border border-zinc-800/50">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${isActive ? "text-white" : "text-zinc-400 hover:text-white"
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-zinc-800/90 border border-emerald-500/25 shadow-[0_0_12px_rgba(16,185,129,0.12)]"
                  />
                )}
                <link.icon className={`relative z-10 w-3.5 h-3.5 ${isActive ? "text-emerald-400" : ""}`} />
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </div>

        {/* Right Side: Search Button & Mobile Menu Hint */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={openCommandMenu}
            className="group flex items-center gap-2 sm:gap-4 px-3 py-1.5 sm:py-2 rounded-xl bg-zinc-950/50 border border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:border-emerald-500/50 transition-all"
            aria-label="Search"
          >
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 group-hover:text-emerald-400 transition-colors" />
              <span className="text-sm font-medium hidden sm:block">Search...</span>
            </div>

            {/* Keystroke Badge */}
            <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded border border-zinc-800 bg-zinc-900 text-[10px] font-mono font-semibold text-zinc-400 group-hover:border-emerald-500/30 group-hover:text-emerald-400 transition-colors">
              {isMac ? "⌘" : "Ctrl"} K
            </kbd>
          </button>
        </div>
      </nav>
    </header>
  );
}