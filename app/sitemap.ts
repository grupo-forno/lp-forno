import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://www.grupofornopaulista.com/", changeFrequency: "monthly", priority: 1 },
    { url: "https://www.grupofornopaulista.com/fornopaulista", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://www.grupofornopaulista.com/fornotrattoria", changeFrequency: "monthly", priority: 0.5 },
    { url: "https://www.grupofornopaulista.com/privacidade", changeFrequency: "yearly", priority: 0.2 },
  ];
}
