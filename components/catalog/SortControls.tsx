'use client';

import { useState, type ReactNode } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DISPLAY_PARAMS, type Attribute } from '@/lib/catalog';
import CatalogFilters from './CatalogFilters';

export const SORTS = [
  { value: '', label: 'Relevance' },
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: low to high' },
  { value: 'price_desc', label: 'Price: high to low' },
];

function useSort() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sort = searchParams.get('sort') ?? '';
  const setSort = (v: string) => {
    const p = new URLSearchParams(searchParams.toString());
    p.delete('page');
    if (v) p.set('sort', v); else p.delete('sort');
    // Nothing left but display params: stay on results instead of the browse view.
    if (![...p.keys()].some((k) => !DISPLAY_PARAMS.has(k))) p.set('all', '1');
    router.push('/products?' + p.toString());
  };
  return [sort, setSort] as const;
}

export function SortSelect() {
  const [sort, setSort] = useSort();
  return (
    <div className="flex items-center gap-2.5">
      <label htmlFor="catalog-sort" className="whitespace-nowrap text-[13px] text-slate">Sort by</label>
      <select
        id="catalog-sort"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="h-10 cursor-pointer rounded-xl border border-[#dcdeee] bg-white px-3 text-[13px] font-semibold text-ink outline-none focus:border-indigo"
      >
        {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
      </select>
    </div>
  );
}

function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="font-display fixed inset-0 z-[100] lg:hidden" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-[rgba(22,23,58,.45)]" onClick={onClose} />
      <div className="absolute inset-x-0 bottom-0 max-h-[82vh] overflow-y-auto rounded-t-[22px] bg-[#f3f4f9] p-4 pb-8 shadow-[0_-10px_40px_rgba(34,36,90,.25)]">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="m-0 text-[15px] font-extrabold text-ink">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border-0 bg-transparent text-slate"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12 M18 6L6 18" /></svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// Sticky Sort / Filter bar, below lg only. Each opens a bottom sheet.
export function MobileSortFilterBar({ filterCount, categories, attributes, bounds }: {
  filterCount: number;
  categories: { name: string; slug: string; count?: number }[];
  attributes: Attribute[];
  bounds: { min: number; max: number } | null;
}) {
  const [sort, setSort] = useSort();
  const [sheet, setSheet] = useState<'sort' | 'filter' | null>(null);
  const btn = 'flex h-14 cursor-pointer items-center justify-center gap-2 border-0 bg-transparent text-sm font-bold text-ink';

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-line bg-white/[.97] shadow-[0_-8px_24px_rgba(34,36,90,.08)] lg:hidden">
        <button type="button" onClick={() => setSheet('sort')} className={`${btn} border-r border-line`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 4v16 M3 8l4-4 4 4 M17 20V4 M13 16l4 4 4-4" /></svg>
          Sort
        </button>
        <button type="button" onClick={() => setSheet('filter')} className={btn}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h16 M7 12h10 M10 18h4" /></svg>
          Filter
          {filterCount > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo px-1.5 text-[11px] text-white">
              {filterCount}<span className="sr-only"> applied</span>
            </span>
          )}
        </button>
      </div>

      {sheet === 'sort' && (
        <Sheet title="Sort by" onClose={() => setSheet(null)}>
          <div className="flex flex-col">
            {SORTS.map((s) => (
              <button
                key={s.value}
                type="button"
                aria-pressed={sort === s.value}
                onClick={() => { setSort(s.value); setSheet(null); }}
                className={`cursor-pointer rounded-xl border-0 px-3 py-3 text-left text-[15px] ${sort === s.value ? 'bg-white font-bold text-indigo' : 'bg-transparent font-medium text-slate'}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </Sheet>
      )}

      {sheet === 'filter' && (
        <Sheet title="Filters" onClose={() => setSheet(null)}>
          <CatalogFilters categories={categories} attributes={attributes} bounds={bounds} />
        </Sheet>
      )}
    </>
  );
}
