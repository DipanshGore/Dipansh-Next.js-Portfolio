// src/app/actions/views.ts
"use server";

import { redis } from "@/lib/redis";
import { generateProjectSlug } from "@/lib/views";
import { revalidatePath } from "next/cache";

export async function incrementProjectView(title: string) {
  if (!redis) return;

  try {
    const slug = generateProjectSlug(title);
    await redis.incr(`project_views:${slug}`);

    // Tell Next.js to purge the cache for the home page so the new count renders immediately
    revalidatePath("/");
  } catch (err) {
    console.error("Failed to increment project view:", err);
  }
}
