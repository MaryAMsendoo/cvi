import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

/** The public pages, for search engines. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/programs`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/impact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/get-involved`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/team`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/governance`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
