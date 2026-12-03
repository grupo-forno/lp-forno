import type { MetadataRoute } from "next";

// Adicionar /trattoria quando for publicada.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://www.grupofornopaulista.com/", changeFrequency: "monthly", priority: 1 },
    { url: "https://www.grupofornopaulista.com/fornopaulista", changeFrequency: "monthly", priority: 0.8 },
  ];
}
