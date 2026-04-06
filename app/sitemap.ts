import { MetadataRoute } from "next"
import { data } from "@/lib/data"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `https://${data.website}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ]
}
