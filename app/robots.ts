import { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // /_next/ (CSS, JS, fonts) stays crawlable so pages can be rendered.
      disallow: ['/g/'],
    },
    sitemap: 'https://trevvy.app/sitemap.xml',
  }
}
