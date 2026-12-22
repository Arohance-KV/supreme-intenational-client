'use client';

import { useState, type FormEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DISPLAY_PARAMS } from '@/lib/catalog';
import { SearchIcon } from './visuals';

const KEEP = '__keep';
// Everything else in the URL is a category-scoped attribute filter.
const CORE_KEYS = new Set(['category', 'sort', 'page', 'limit', 'minPrice', 'maxPrice', 'search', ...DISPLAY_PARAMS]);

// Search box with a category scope picker. Submits on Enter or the button,
// not per keystroke. The scope picker is desktop-only, as in the design.
export default function CatalogSearch({ categories, placeholder }: {
  categories: { name: string; slug: string }[];
  placeholder: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlSearch = searchParams.get('search') ?? '';
  const selected = searchParams.getAll('category');
  const urlScope = selected.length > 1 ? KEEP : selected[0] ?? '';

  // Re-seed the fields when the URL changes underneath (chip removed, category picked).
  const urlKey = `${urlSearch}|${urlScope}`;
  const [seed, setSeed] = useState(urlKey);
  const [term, setTerm] = useState(urlSearch);
  const [scope, setScope] = useState(urlScope);
  if (seed !== urlKey) {
    setSeed(urlKey);
    setTerm(urlSearch);
    setScope(urlScope);
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams(searchParams.toString());
    p.delete('page');
    const q = term.trim();
    if (q) p.set('search', q); else p.delete('search');
    if (scope !== KEEP) {
      const before = p.getAll('category').join(',');
      p.delete('category');
      if (scope) p.set('category', scope);
      if (before !== scope) {
        for (const key of new Set(p.keys())) if (!CORE_KEYS.has(key)) p.delete(key);
      }
    }
    if ([...p.keys()].some((k) => !DISPLAY_PARAMS.has(k))) p.delete('all');
    const qs = p.toString();
    router.push(qs ? '/products?' + qs : '/products');
  };

  return (
    <form
      role="search"
      onSubmit={submit}
      className="flex h-12 min-w-0 flex-1 overflow-hidden rounded-[14px] border-[1.5px] border-indigo bg-white shadow-[0_6px_20px_rgba(34,36,90,.06)] lg:h-[50px]"
    >
      <label htmlFor="catalog-scope" className="sr-only">Search in</label>
      <select
        id="catalog-scope"
        value={scope}
        onChange={(e) => setScope(e.target.value)}
        className="hidden max-w-[200px] cursor-pointer border-0 border-r border-line bg-[#f3f4f9] pl-4 pr-3 text-[13px] font-semibold text-ink outline-none sm:block"
      >
        <option value="">All categories</option>
        {selected.length > 1 && <option value={KEEP}>Selected categories ({selected.length})</option>}
        {categories.map((c) => (
          <option key={c.slug} value={c.slug}>{c.name}</option>
        ))}
      </select>
      <label htmlFor="catalog-q" className="sr-only">Search products</label>
      <input
        id="catalog-q"
        type="search"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 border-0 bg-transparent px-3.5 text-[15px] text-ink outline-none placeholder:text-[#6e7091] sm:px-4 sm:text-sm"
      />
      <button
        type="submit"
        aria-label="Search"
        className="flex w-[52px] shrink-0 cursor-pointer items-center justify-center border-0 bg-indigo text-white transition-colors hover:bg-[#3a3c98] lg:w-[58px]"
      >
        <SearchIcon />
      </button>
    </form>
  );
}
