// src/app/layout.tsx

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { CommandMenuLoader } from "@/components/interactive/command-menu-loader";
import { ScrollToTop } from "@/components/interactive/scroll-to-top";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MotionProvider, ScrollProgress } from "@/components/ui/motion";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dipansh-next-js-portfolio.vercel.app"),
  title: "Dipansh Bhaskar Gore | Full-Stack Developer",
  description:
    "Full-Stack Software Engineer specializing in Next.js (App Router), React 19, Node.js, TypeScript, real-time WebSocket applications, and LLM-powered features.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth scroll-pt-20`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-zinc-950 text-white"
        suppressHydrationWarning
      >
        <MotionProvider>
          {/* Top Scroll Progress Line */}
          <ScrollProgress />

          {/* Global Navigation */}
          <Navbar />

          {/* Main Content Area */}
          <main className="flex-1">
            {children}
          </main>

          {/* Global Footer */}
          <Footer />

          {/* Command Menu & Back to Top */}
          <CommandMenuLoader />
          <ScrollToTop />
        </MotionProvider>
      </body>
    </html>
  );
}