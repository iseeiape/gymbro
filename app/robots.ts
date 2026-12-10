import { MetadataRoute } from 'next'

// Nu blocăm /_next/: Googlebot are nevoie de JS/CSS ca să randeze paginile.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://gymbro.ro/sitemap.xml',
  }
}
