// Public address of this site, no trailing slash. Netlify sets URL to the primary domain.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || 'http://localhost:3000').replace(/\/+$/, '');
