import { ApiError } from './api';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4010';

async function catalogFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { next: { revalidate: 60 } });
  // A proxy error page is HTML, not JSON. The status lets pages tell "missing" from "API down".
  const json = await res.json().catch(() => null);
  if (!res.ok || !json || json.success === false) {
    throw new ApiError(json?.message ?? 'Catalog fetch failed', res.status);
  }
  return json.data as T;
}

export interface ProductBadge {
  label: string;
  variant: 'primary' | 'accent';
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  images: string[];
  badge: ProductBadge | null;
  rating: number;
  totalReviews: number;
  minPrice: number;
  originalMinPrice: number;
  category?: string;
  isFeatured?: boolean;
}

export interface CategoryAttribute {
  attributeId: string;
  displayOrder: number;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  attributes: CategoryAttribute[];
  // Live public products in the category (what its listing shows). Optional: an API
  // from before the field was added leaves it out.
  productCount?: number;
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export function getFeatured(): Promise<Product[]> {
  return catalogFetch<Product[]>('/catalog/products/featured');
}

export function getBestsellers(): Promise<Product[]> {
  return catalogFetch<Product[]>('/catalog/products/bestsellers');
}

export function getCategories(): Promise<Category[]> {
  return catalogFetch<Category[]>('/catalog/categories');
}

export function getProducts(
  qs?: string,
): Promise<{ products: Product[]; pagination: Pagination }> {
  return catalogFetch<{ products: Product[]; pagination: Pagination }>(
    `/catalog/products${qs ?? ''}`,
  );
}

// Type-ahead for the search box: the first few products whose name contains `term`
// (the listing's `search` is a case-insensitive substring match, unlike /catalog/search,
// which matches whole words only), within `categories` when given.
export async function searchSuggestions(
  term: string,
  categories: string[],
  signal: AbortSignal,
  limit = 6,
): Promise<{ products: Product[]; total: number }> {
  const p = new URLSearchParams({ search: term, limit: String(limit) });
  categories.forEach((c) => p.append('category', c));
  const res = await fetch(`${API_URL}/catalog/products?${p}`, { signal });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json || json.success === false) throw new ApiError(json?.message ?? 'Search failed', res.status);
  return { products: json.data.products, total: json.data.pagination.total };
}

export interface AttributeValue {
  _id: string;
  slug: string;
  label: string;
  isActive: boolean;
  meta?: Record<string, string>;
}

export interface Attribute {
  _id: string;
  name: string;
  slug: string;
  unit?: string;
  values: AttributeValue[];
}

export function getAttributes(category?: string): Promise<Attribute[]> {
  return catalogFetch<Attribute[]>(
    category ? `/catalog/attributes?category=${encodeURIComponent(category)}` : '/catalog/attributes',
  );
}

export function getPriceRange(): Promise<{ min: number; max: number }> {
  return catalogFetch<{ min: number; max: number }>('/catalog/price-range');
}

// URL params the products page uses for display only (grid/list view, "browse all").
// They never reach the API: it treats unknown keys as attribute filters.
export const DISPLAY_PARAMS = new Set(['view', 'all']);

// ₹1,299 / ₹89.50, Indian digit grouping, no trailing .00.
export function formatInr(n: number): string {
  return '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
}

export interface VariantAttribute {
  attributeId: string;
  attributeName: string;
  attributeSlug: string;
  valueId: string;
  valueLabel: string;
  valueSlug: string;
  valueMeta: Record<string, string>;
}

export interface ProductVariant {
  _id: string;
  product: string;
  sku: string;
  price: number;
  originalPrice: number;
  stock: number;
  moq: number;
  images: string[];
  attributes: VariantAttribute[];
  variantKey: string;
  isActive: boolean;
  flashSalePrice: number | null;
  flashSaleEndsAt: string | null;
  createdAt: string;
  updatedAt: string;
}

// What the variant costs at `now`. Mirrors the server's getEffectivePrice: a flash price
// only counts until its end time, even though the field stays set afterwards.
export function livePrice(v: ProductVariant, now: number): { price: number; compareAt: number } {
  const onSale = v.flashSalePrice != null && v.flashSaleEndsAt != null && Date.parse(v.flashSaleEndsAt) > now;
  return onSale ? { price: v.flashSalePrice!, compareAt: v.price } : { price: v.price, compareAt: v.originalPrice };
}

export interface ProductDetail {
  product: Product & {
    description: string;
    details: string;
    materials: string;
    shipping: string;
    isActive: boolean;
    totalPurchases: number;
    visibility: 'public' | 'company';
    hsn?: string;
    gstRate?: number;
  };
  variants: ProductVariant[];
}

export function getProductBySlug(slug: string): Promise<ProductDetail> {
  return catalogFetch<ProductDetail>(`/catalog/products/${slug}`);
}

export function getRelated(slug: string): Promise<Product[]> {
  return catalogFetch<Product[]>(`/catalog/products/${slug}/related`);
}
