# ✦ Dipansh Bhaskar Gore | Full-Stack Engineering Portfolio

> A performance-driven developer portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4 — featuring a dark Emerald/Zinc engineering aesthetic, zero-dependency CSS/DOM motion & spotlight physics, and ISR-cached live telemetry.

[![Live Deployment](https://img.shields.io/badge/Live_Site-Vercel-10b981?style=for-the-badge&logo=vercel)](https://dipansh-next-js-portfolio.vercel.app)

**🌐 Live URL:** [https://dipansh-next-js-portfolio.vercel.app](https://dipansh-next-js-portfolio.vercel.app)

---

## 🚀 Architecture & Features

* **Zero-Dependency Motion & Spotlight Physics:** Built with pure GPU-composited CSS animations, `IntersectionObserver`, and `requestAnimationFrame` (honoring `prefers-reduced-motion`) — featuring CSS-variable cursor-tracking `SpotlightCard` radial glows, staggered scroll choreography, 3D profile tilt, animated hero metric counters, and a scroll progress bar.
* **Smart Navigation & Lazy Command Palette:** Scroll-direction auto-hiding navbar with an `IntersectionObserver` active-section pill, floating back-to-top button, and a dynamically loaded `Ctrl/Cmd + K` command menu (`cmdk` deferred until first open) with section jumps, live project demo shortcuts, resume download, and clipboard toast feedback.
* **Matrix Circuit UI & Bento Grids:** Isolated SVG circuit board background, asymmetric `1 + 2` case-study showcase (**OrbitChat**, **AgriZONE**, **Product Admin Dashboard**), 7-category technical skills grid, Currently Learning bento, and About bento.
* **Server Actions & ISR-Cached Telemetry:** Upstash Redis-backed project view counters (`ViewBadge` via `unstable_cache` with 1m ISR + `revalidatePath("/")` on `TrackedLink` clicks) and a Zod-validated Resend contact form using React 19 `useActionState`.
* **SEO & Dynamic OG Images:** Dynamic `1200×630` OpenGraph image generation via `next/og` (`ImageResponse`) and `Geist` / `Geist_Mono` typography via `@theme inline`.

---

## 💻 Tech Stack

* **Framework:** Next.js 16 (App Router, Turbopack, ISR)
* **Library:** React 19 & TypeScript 5
* **Styling & Motion:** Tailwind CSS v4 & native CSS / `IntersectionObserver` / rAF
* **Command & Icons:** `cmdk` (lazy-loaded) & Lucide React
* **Backend & Services:** Upstash Redis (`@upstash/redis`), Resend, Zod
* **Deployment:** Vercel

---

## 🛠️ Local Development

To run this project locally, ensure you have Node.js installed and follow these steps:

```bash
# 1. Clone the repository
git clone https://github.com/DipanshGore/Dipansh-Next.js-Portfolio.git

# 2. Navigate into the directory
cd Dipansh-Next.js-Portfolio

# 3. Install dependencies
npm install

# 4. Set up environment variables
# Create a .env.local file in the root directory:
# RESEND_API_KEY=your_resend_api_key_here
# UPSTASH_REDIS_REST_URL=your_upstash_redis_rest_url_here
# UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_rest_token_here

# 5. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.
