import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Portals, accounts and token links have nothing for search engines.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/seller', '/employee', '/company', '/account', '/cart', '/quotation', '/wishlist', '/login', '/signup', '/forgot-password', '/reset-password'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
