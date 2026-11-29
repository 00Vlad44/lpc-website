import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const base = "https://laurierprivatecapital.ca";
const routes = [
  "",
  "/about",
  "/analyst-program",
  "/team",
  "/placements",
  "/partners",
  "/join",
  "/faq",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${base}${route}/`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
