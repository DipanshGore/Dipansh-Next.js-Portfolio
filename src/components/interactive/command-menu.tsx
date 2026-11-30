// src/components/interactive/command-menu.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  FileDown,
  Home,
  Mail,
  Search,
  Send,
  Terminal,
  User,
} from "lucide-react";
import { Icons } from "@/components/ui/icons";
import { PERSONAL_INFO, PROJECTS } from "@/lib/data";

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  const copyEmailWithToast = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2400);
  };

  return (
    <>
      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Global Command Menu"
        className="fixed top-1/2 left-1/2 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-zinc-800/90 bg-zinc-950/95 backdrop-blur-xl shadow-2xl shadow-black/70 z-50 overflow-hidden font-sans"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center border-b border-zinc-800 px-3" cmdk-input-wrapper="">
            <Search className="mr-2 h-4 w-4 shrink-0 text-emerald-400/80" />
            <Command.Input
              placeholder="Type a command or search..."
              className="flex h-12 w-full rounded-md bg-transparent py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          <Command.List className="max-h-80 overflow-y-auto overflow-x-hidden p-2">
            <Command.Empty className="py-6 text-center text-sm text-zinc-500">
              No results found.
            </Command.Empty>

            <Command.Group heading="Navigation" className="px-2 py-1.5 text-xs font-medium text-zinc-500">
              <Command.Item
                onSelect={() => runCommand(() => router.push("/"))}
                className="relative flex cursor-pointer select-none items-center rounded-lg px-2.5 py-2 text-sm text-zinc-200 outline-none aria-selected:bg-zinc-800/90 aria-selected:text-white data-disabled:pointer-events-none data-disabled:opacity-50"
              >
                <Home className="mr-2.5 h-4 w-4 text-zinc-400" />
                <span>Home</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => router.push("/#projects"))}
                className="relative flex cursor-pointer select-none items-center rounded-lg px-2.5 py-2 text-sm text-zinc-200 outline-none aria-selected:bg-zinc-800/90 aria-selected:text-white"
              >
                <Terminal className="mr-2.5 h-4 w-4 text-zinc-400" />
                <span>Projects</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => router.push("/#skills"))}
                className="relative flex cursor-pointer select-none items-center rounded-lg px-2.5 py-2 text-sm text-zinc-200 outline-none aria-selected:bg-zinc-800/90 aria-selected:text-white"
              >
                <Cpu className="mr-2.5 h-4 w-4 text-zinc-400" />
                <span>Skills &amp; Architecture</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => router.push("/#about"))}
                className="relative flex cursor-pointer select-none items-center rounded-lg px-2.5 py-2 text-sm text-zinc-200 outline-none aria-selected:bg-zinc-800/90 aria-selected:text-white"
              >
                <User className="mr-2.5 h-4 w-4 text-zinc-400" />
                <span>About</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => router.push("/#contact"))}
                className="relative flex cursor-pointer select-none items-center rounded-lg px-2.5 py-2 text-sm text-zinc-200 outline-none aria-selected:bg-zinc-800/90 aria-selected:text-white"
              >
                <Send className="mr-2.5 h-4 w-4 text-zinc-400" />
                <span>Contact</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Live Demos" className="px-2 py-1.5 text-xs font-medium text-zinc-500 mt-2">
              {PROJECTS.filter((p) => p.liveUrl).map((project) => (
                <Command.Item
                  key={project.title}
                  onSelect={() => runCommand(() => window.open(project.liveUrl, "_blank"))}
                  className="relative flex cursor-pointer select-none items-center justify-between rounded-lg px-2.5 py-2 text-sm text-zinc-200 outline-none aria-selected:bg-zinc-800/90 aria-selected:text-white"
                >
                  <span className="flex items-center">
                    <ExternalLink className="mr-2.5 h-4 w-4 text-emerald-400" />
                    <span>{project.title}</span>
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">{project.badge}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Actions" className="px-2 py-1.5 text-xs font-medium text-zinc-500 mt-2">
              <Command.Item
                onSelect={() => runCommand(copyEmailWithToast)}
                className="relative flex cursor-pointer select-none items-center rounded-lg px-2.5 py-2 text-sm text-zinc-200 outline-none aria-selected:bg-zinc-800/90 aria-selected:text-white"
              >
                <Mail className="mr-2.5 h-4 w-4 text-zinc-400" />
                <span>Copy Email Address</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => window.open(PERSONAL_INFO.resumeUrl, "_blank"))}
                className="relative flex cursor-pointer select-none items-center rounded-lg px-2.5 py-2 text-sm text-zinc-200 outline-none aria-selected:bg-zinc-800/90 aria-selected:text-white"
              >
                <FileDown className="mr-2.5 h-4 w-4 text-zinc-400" />
                <span>Download Resume</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Socials" className="px-2 py-1.5 text-xs font-medium text-zinc-500 mt-2">
              <Command.Item
                onSelect={() => runCommand(() => window.open(PERSONAL_INFO.github, "_blank"))}
                className="relative flex cursor-pointer select-none items-center rounded-lg px-2.5 py-2 text-sm text-zinc-200 outline-none aria-selected:bg-zinc-800/90 aria-selected:text-white"
              >
                <Icons.github className="mr-2.5 h-4 w-4" />
                <span>GitHub</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runCommand(() => window.open(PERSONAL_INFO.linkedin, "_blank"))}
                className="relative flex cursor-pointer select-none items-center rounded-lg px-2.5 py-2 text-sm text-zinc-200 outline-none aria-selected:bg-zinc-800/90 aria-selected:text-white"
              >
                <Icons.linkedin className="mr-2.5 h-4 w-4" />
                <span>LinkedIn</span>
              </Command.Item>
            </Command.Group>
          </Command.List>
        </motion.div>
      </Command.Dialog>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Clipboard copy toast notification */}
      <AnimatePresence>
        {copiedToast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-500/30 bg-zinc-900/95 backdrop-blur-md text-xs font-mono text-emerald-300 shadow-2xl shadow-black/60"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Email copied: {PERSONAL_INFO.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}