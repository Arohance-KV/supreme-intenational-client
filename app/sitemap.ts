import type { MetadataRoute } from 'next';
import { getProducts } from '@/lib/catalog';
import { getBlogs } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

const PAGES = ['', '/products', '/clients', '/blog', '/about', '/careers', '/contact'];

// Walks a paged API list. If the API fails partway, the sitemap keeps what it has.
async function slugs(load: (page: number) => Promise<{ slugs: string[]; pages: number }>): Promise<string[]> {
  const out: string[] = [];
  try {
    for (let page = 1, pages = 1; page <= pages; page++) {
      const res = await load(page);
      out.push(...res.slugs);
      pages = res.pages;
    }
  } catch (err) {
    console.error('sitemap: list incomplete', err);
  }
  return out;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, blogs] = await Promise.all([
    slugs(async (page) => {
      const r = await getProducts(`?sort=newest&limit=50&page=${page}`);
      return { slugs: r.products.map((p) => p.slug), pages: r.pagination.pages };
    }),
    slugs(async (page) => {
      const r = await getBlogs(page);
      return { slugs: r.blogs.map((b) => b.slug), pages: r.pagination.pages };
    }),
  ]);
  return [
    ...PAGES.map((p) => `${SITE_URL}${p}`),
    ...products.map((s) => `${SITE_URL}/products/${encodeURIComponent(s)}`),
    ...blogs.map((s) => `${SITE_URL}/blog/${encodeURIComponent(s)}`),
  ].map((url) => ({ url }));
}
