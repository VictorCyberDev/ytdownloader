export const dynamic = "force-static";
export const revalidate = false;

import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mizelo-preview.onrender.com";

export default function robots(): MetadataRoute.Robots {
  const productionDomainConfigured = Boolean(process.env.NEXT_PUBLIC_SITE_URL);
  return {
    rules: productionDomainConfigured
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: new URL("/sitemap.xml", baseUrl).toString(),
  };
}
