// src/lib/views.ts
import { unstable_cache } from "next/cache";
import { redis } from "@/lib/redis";

export const generateProjectSlug = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/**
 * Fetches cached project view counts via ISR so `/` stays statically served from the CDN.
 * Invalidated on click via `revalidatePath("/")` in `incrementProjectView`.
 */
export const getProjectViews = unstable_cache(
  async (title: string): Promise<number> => {
    if (!redis) return 0;

    try {
      const slug = generateProjectSlug(title);
      const views = await redis.get<number>(`project_views:${slug}`);
      return views ?? 0;
    } catch (err) {
      console.error("Failed to fetch project views:", err);
      return 0;
    }
  },
  ["project-views"],
  { revalidate: 60, tags: ["project-views"] }
);
