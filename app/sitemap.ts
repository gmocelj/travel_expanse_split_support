import { MetadataRoute } from 'next'
import { homeAlternates, homeUrl, locales } from '@/lib/i18n/config'
import { SITE_PAGES, pageAlternates, pageUrl } from '@/lib/site-pages'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = homeAlternates()
  return [
    ...locales.map((locale) => ({
      url: homeUrl(locale),
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 1,
      alternates: { languages },
    })),
    ...SITE_PAGES.flatMap((slug) =>
      locales.map((locale) => ({
        url: pageUrl(locale, slug),
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: slug === 'press' ? 0.4 : 0.8,
        alternates: { languages: pageAlternates(slug) },
      })),
    ),
    {
      url: 'https://trevvy.app/privacy/',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://trevvy.app/terms/',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://trevvy.app/delete-account/',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
