import { DISPLAY_PARAMS, formatInr } from './catalog';
import { BUDGETS } from '@/components/catalog/visuals';

// Products-page URL helpers, shared by the server page and the client filter UI.
//
// A multi-select filter (category, any attribute) lives in ONE comma-joined param:
//   /products?category=bags-and-accessories,watches&color=black,blue
// never as repeated keys (?category=a&category=b). The App Router keys a page's cached
// render by Object.fromEntries(searchParams), which keeps only the LAST value of a repeated
// key: ?category=a&category=b and ?category=b then share one entry, so unticking `a`
// navigated to a URL whose page was "already loaded" and the old results, title and chips
// stayed on screen. Slugs never contain commas, so the comma form is unambiguous.
// Repeated keys are still read (old links); the page redirects them to the comma form.

// Keys that hold a single value. Every other key is a list (category, attribute slugs).
const SCALAR_KEYS = new Set(['sort', 'page', 'limit', 'minPrice', 'maxPrice', 'search', ...DISPLAY_PARAMS]);

export const isListKey = (key: string) => !SCALAR_KEYS.has(key);

type ReadableParams = Pick<URLSearchParams, 'getAll' | 'get' | 'keys' | 'has'>;

// All values of a list key, de-duplicated, in order. Reads both URL forms.
export function readList(params: ReadableParams, key: string): string[] {
  const out: string[] = [];
  for (const raw of params.getAll(key)) {
    for (const part of raw.split(',')) {
      const v = part.trim();
      if (v && !out.includes(v)) out.push(v);
    }
  }
  return out;
}

export function writeList(params: URLSearchParams, key: string, values: string[]) {
  params.delete(key);
  if (values.length) params.set(key, values.join(','));
}

export function toggleInList(params: URLSearchParams, key: string, value: string) {
  const cur = readList(params, key);
  writeList(params, key, cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value]);
}

// Query string with commas left readable (?category=a,b rather than a%2Cb).
export function queryString(params: URLSearchParams): string {
  return params.toString().replace(/%2C/gi, ',');
}

// The comma form of a query that still uses repeated keys, or null if it's already canonical.
export function canonicalQuery(params: URLSearchParams): string | null {
  let changed = false;
  const out = new URLSearchParams();
  for (const key of new Set(params.keys())) {
    const all = params.getAll(key);
    if (isListKey(key)) {
      const list = readList(params, key);
      if (all.length !== 1 || all[0] !== list.join(',')) changed = true;
      if (list.length) out.set(key, list.join(','));
    } else {
      if (all.length !== 1) changed = true;
      out.set(key, all[0]); // the server page reads scalars with get(), i.e. the first value
    }
  }
  return changed ? queryString(out) : null;
}

// The API takes list filters as repeated keys and never sees display-only params.
export function toApiParams(params: ReadableParams): URLSearchParams {
  const out = new URLSearchParams();
  for (const key of new Set(params.keys())) {
    if (DISPLAY_PARAMS.has(key)) continue;
    if (isListKey(key)) readList(params, key).forEach((v) => out.append(key, v));
    else out.set(key, params.get(key) ?? '');
  }
  return out;
}

// After a filter change: drop the page, and keep ?all=1 only when nothing else is left, so an
// emptied filter set stays on the results view instead of falling back to the browse view.
export function settle(params: URLSearchParams) {
  params.delete('page');
  if ([...params.keys()].some((k) => !DISPLAY_PARAMS.has(k))) params.delete('all');
  else params.set('all', '1');
}

// ── Applied-filter chips ──

export interface FilterLabels {
  categories: Record<string, string>; // slug → name
  attributes: Record<string, Record<string, string>>; // attribute slug → value slug → label
}

export interface AppliedFilter {
  id: string;
  label: string;
  remove: (p: URLSearchParams) => void;
}

function priceLabel(min?: number, max?: number) {
  const span = BUDGETS.findIndex((b) => (b.min ?? undefined) === min);
  const end = BUDGETS.findIndex((b) => (b.max ?? undefined) === max);
  if (span !== -1 && end !== -1 && span === end) return BUDGETS[span].label;
  if (min !== undefined && max !== undefined) return `${formatInr(min)} – ${formatInr(max)}`;
  if (max !== undefined) return `Under ${formatInr(max)}`;
  return `${formatInr(min ?? 0)} +`;
}

const removeFromList = (key: string, value: string) => (p: URLSearchParams) =>
  writeList(p, key, readList(p, key).filter((v) => v !== value));

// One chip per applied value, in URL order: categories, search, price, then attributes.
export function appliedFilters(params: ReadableParams, labels: FilterLabels): AppliedFilter[] {
  const out: AppliedFilter[] = [];
  for (const slug of readList(params, 'category')) {
    out.push({ id: `category:${slug}`, label: labels.categories[slug] ?? slug.replace(/-/g, ' '), remove: removeFromList('category', slug) });
  }
  const search = params.get('search');
  if (search) out.push({ id: 'search', label: `“${search}”`, remove: (p) => p.delete('search') });
  const min = params.get('minPrice');
  const max = params.get('maxPrice');
  if (min || max) {
    out.push({
      id: 'price',
      label: priceLabel(min ? Number(min) : undefined, max ? Number(max) : undefined),
      remove: (p) => { p.delete('minPrice'); p.delete('maxPrice'); },
    });
  }
  for (const key of new Set(params.keys())) {
    if (!isListKey(key) || key === 'category') continue;
    for (const v of readList(params, key)) {
      out.push({ id: `${key}:${v}`, label: labels.attributes[key]?.[v] ?? v.replace(/-/g, ' '), remove: removeFromList(key, v) });
    }
  }
  return out;
}
