import type { MetadataRoute } from "next"

const siteUrl = "https://miauzly.ch"
const publicPaths = ["", "/faq", "/ueber-uns", "/verhaltenskodex", "/agb", "/datenschutz", "/impressum"]

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.flatMap((path) => {
    const germanUrl = `${siteUrl}/de${path}`
    const englishUrl = `${siteUrl}/en${path}`
    return [
      {
        url: germanUrl,
        alternates: { languages: { de: germanUrl, en: englishUrl, "x-default": germanUrl } },
      },
      {
        url: englishUrl,
        alternates: { languages: { de: germanUrl, en: englishUrl, "x-default": germanUrl } },
      },
    ]
  })
}
