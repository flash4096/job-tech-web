import type { MetadataRoute } from "next";

const BASE_URL = "https://jobtech.dockflow.duckdns.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/o-nas", "/oferta", "/proces", "/kontakt"];
  const now = new Date();
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
