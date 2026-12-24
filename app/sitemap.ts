export const dynamic = "force-static";
export const revalidate = false;

import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mizelo-preview.onrender.com";
const paths = [
  "/", "/image-compressor/", "/compress-image-to-20kb/", "/compress-image-to-50kb/",
  "/compress-image-to-100kb/", "/compress-image-to-200kb/", "/resize-image/",
  "/image-format-converter/", "/batch-image-compressor/", "/requirements/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: new URL(path, baseUrl).toString(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
