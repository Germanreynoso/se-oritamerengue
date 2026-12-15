import type { MetadataRoute } from "next";
import { urlSitio } from "@/config/negocio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: urlSitio, changeFrequency: "monthly", priority: 1 }];
}
