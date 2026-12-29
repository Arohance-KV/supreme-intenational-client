'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { getProducts, type Pagination, type Product } from '@/lib/catalog';
import CatalogCard from './CatalogCard';
import { useCatalogPending } from './CatalogUrl';

// Results grid/list. Page 1 is server-rendered; the next pages load on their own as the
// end of the list nears (infinite scroll, every screen size). The parent keys this by query,
// so a filter change starts fresh and a late page from the old query can't land here.
export default function CatalogResults({ products, pagination, qs, layout }: {
  products: Product[];
  pagination: Pagination;
  qs: string;
  layout: 'grid' | 'list';
}) {
  const [extra, setExtra] = useState<Product[]>([]);
  const [page, setPage] = useState(pagination.page);
  const [state, setState] = useState<'idle' | 'loading' | 'failed'>('idle');
  const busy = useRef(false);
  const sentinel = useRef<HTMLDivElement>(null);
  // A filter change is on its way: dim the stale results until the new ones replace them.
  const stale = useCatalogPending();

  const items = [...products, ...extra];
  const done = page >= pagination.pages;
  const shown = Math.min(items.length, pagination.total);

  const loadMore = useCallback(() => {
    if (busy.current || done) return;
    busy.current = true;
    setState('loading');
    const p = new URLSearchParams(qs);
    p.set('page', String(page + 1));
    getProducts('?' + p.toString())
      .then((r) => {
        // Pages can overlap if the catalogue changed between requests; skip repeats.
        setExtra((prev) => {
          const seen = new Set([...products, ...prev].map((x) => x._id));
          return [...prev, ...r.products.filter((x) => !seen.has(x._id))];
        });
        setPage((n) => n + 1);
        setState('idle');
      })
      .catch(() => setState('failed'))
      .finally(() => { busy.current = false; });
  }, [qs, page, done, products]);

  // Load the next page when the end of the list comes within ~1.5 screens. The observer is
  // rebuilt after each page, so a short page that leaves the end in view loads another.
  useEffect(() => {
    const el = sentinel.current;
    if (!el || done || state !== 'idle') return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && loadMore(), { rootMargin: '0px 0px 150% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [loadMore, done, state]);

  return (
    <>
      <div aria-busy={stale} className={`transition-opacity duration-200 ${stale ? 'pointer-events-none opacity-50' : ''}`}>
        {layout === 'grid' ? (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(188px,1fr))] sm:gap-4">
            {items.map((p) => <CatalogCard key={p._id} product={p} layout="grid" />)}
            {state === 'loading' && Array.from({ length: 4 }).map((_, i) => (
              <div key={`sk-${i}`} aria-hidden="true" className="h-[300px] animate-pulse rounded-2xl bg-white sm:h-[330px]" />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {items.map((p) => <CatalogCard key={p._id} product={p} layout="list" />)}
            {state === 'loading' && Array.from({ length: 2 }).map((_, i) => (
              <div key={`sk-${i}`} aria-hidden="true" className="h-[132px] animate-pulse rounded-2xl bg-white" />
            ))}
          </div>
        )}
      </div>

      <div ref={sentinel} className="flex flex-col items-center gap-2.5 pb-1 pt-3">
        <span className="text-[12.5px] text-slate sm:text-[13px]" aria-live="polite">
          Showing {shown.toLocaleString('en-IN')} of {pagination.total.toLocaleString('en-IN')} products
          {state === 'loading' && <span> · loading more…</span>}
        </span>
        <div className="h-1 w-40 rounded bg-[#e2e3ef] sm:w-[220px]" aria-hidden="true">
          <div className="h-1 rounded bg-indigo" style={{ width: `${pagination.total ? (shown / pagination.total) * 100 : 0}%` }} />
        </div>
        {state === 'failed' && (
          <button
            type="button"
            onClick={() => { setState('idle'); }}
            className="mt-1 h-[46px] cursor-pointer rounded-[13px] border-[1.5px] border-indigo bg-white px-[26px] text-sm font-bold text-indigo"
          >
            Couldn’t load more, try again
          </button>
        )}
      </div>
    </>
  );
}
