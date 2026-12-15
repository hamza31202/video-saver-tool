import { SITE } from "@/lib/site";

export default function sitemap() {
  const pages = [
    ["", 1],
    ["/how-it-works", 0.8],
    ["/formats", 0.8],
    ["/faq", 0.7],
    ["/privacy", 0.4],
    ["/terms", 0.4],
  ];
  return pages.map(([path, priority]) => ({
    url: `${SITE.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority,
  }));
}
