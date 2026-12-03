import type { MetadataRoute } from "next";

// Só a home existe hoje; adicionar /fornopaulista e /trattoria quando forem publicadas.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://www.grupofornopaulista.com/", changeFrequency: "monthly", priority: 1 }];
}
