// Public, website-facing content reads (client logos, case studies, blogs).
// Server-component fetch with ISR, mirroring lib/catalog.ts. Popups are fetched
// separately on the client (SitePopupHost) since they drive interactivity.
import { ApiError } from './api';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4010';

async function contentFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { next: { revalidate: 60 } });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json || json.success === false) throw new ApiError(json?.message ?? 'Content fetch failed', res.status);
  return json.data as T;
}

// Never let a missing/booting API blank the whole page: fall back to empty.
async function safe<T>(p: Promise<T>, fallback: T): Promise<T> {
  try { return await p; } catch { return fallback; }
}

export interface ClientLogo { _id: string; name: string; logoUrl: string; website: string; order: number; }
export interface CaseStudy { _id: string; title: string; industry: string; summary: string; coverImage: string; result: string; }
export interface Blog {
  _id: string; title: string; slug: string; excerpt: string; content: string;
  coverImage: string; tags: string[]; publishedAt: string | null; createdAt: string;
}
export interface BlogList { blogs: Blog[]; pagination: { total: number; page: number; limit: number; pages: number } }

export function getClientLogos(): Promise<ClientLogo[]> {
  return safe(contentFetch<ClientLogo[]>('/content/client-logos'), []);
}
export function getCaseStudies(): Promise<CaseStudy[]> {
  return safe(contentFetch<CaseStudy[]>('/content/case-studies'), []);
}
export function getBlogs(page = 1): Promise<BlogList> {
  return safe(contentFetch<BlogList>(`/blogs?page=${page}&limit=12`), { blogs: [], pagination: { total: 0, page: 1, limit: 12, pages: 0 } });
}
// null only when the post doesn't exist; an API failure throws, so it isn't shown as a 404.
export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  try {
    return await contentFetch<Blog>(`/blogs/${slug}`);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return null;
    throw err;
  }
}
