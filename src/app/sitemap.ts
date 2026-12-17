import type { MetadataRoute } from "next";
import { API_URL } from "../lib/api.ts";

const SITE = "https://esperanzalaguna.com";

const STATIC_PAGES = [
  "",
  "/catalogo",
  "/clubes",
  "/arma-tu-uniforme",
  "/quotes",
  "/track-order",
  "/contact",
  "/legal/terms",
  "/legal/privacy",
  "/legal/cookies",
  "/legal/refunds",
  "/legal/shipping",
  "/legal/legal-notice",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let products: { id: string; updatedAt?: string; isPublished?: boolean }[] = [];
  try {
    const res = await fetch(`${API_URL}/products`, { next: { revalidate: 3600 } });
    if (res.ok) products = await res.json();
  } catch {
    // Fallback to static routes if API is temporarily unreachable
  }

  return [
    ...STATIC_PAGES.map((path) => ({
      url: `${SITE}${path}`,
      changeFrequency: (path === "" || path === "/catalogo" ? "daily" : "weekly") as "daily" | "weekly",
      priority: path === "" ? 1.0 : path === "/catalogo" ? 0.9 : 0.7,
    })),
    ...products
      .filter((p) => p.isPublished !== false)
      .map((p) => ({
        url: `${SITE}/products/${p.id}`,
        lastModified: p.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
  ];
}
