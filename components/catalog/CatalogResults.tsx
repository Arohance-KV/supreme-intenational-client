'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { getProducts, type Pagination, type Product } from '@/lib/catalog';
import CatalogCard from './CatalogCard';

// Results grid/list. Page 1 is server-rendered; more pages append on "Load more"
// (desktop) or automatically as the footer scrolls into view (below lg).
// The parent keys this by query, so a filter change starts fresh.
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
  const footer = useRef<HTMLDivElement>(null);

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
        setExtra((prev) => [...prev, ...r.products]);
        setPage((n) => n + 1);
        setState('idle');
      })
      .catch(() => setState('failed'))
      .finally(() => { busy.current = false; });
  }, [qs, page, done]);

  // Mobile: infinite scroll, as in the design ("loading more as you scroll").
  useEffect(() => {
    const el = footer.current;
    if (!el || done || state === 'failed') return;
    const mq = window.matchMedia('(max-width: 1023px)');
    if (!mq.matches) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && loadMore(), { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, [loadMore, done, state]);

  return (
    <>
      {layout === 'grid' ? (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(188px,1fr))] sm:gap-4">
          {items.map((p) => <CatalogCard key={p._id} product={p} layout="grid" />)}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((p) => <CatalogCard key={p._id} product={p} layout="list" />)}
        </div>
      )}

      <div ref={footer} className="flex flex-col items-center gap-2.5 pb-1 pt-3">
        <span className="text-[12.5px] text-slate sm:text-[13px]" aria-live="polite">
          Showing {shown.toLocaleString('en-IN')} of {pagination.total.toLocaleString('en-IN')} products
          {!done && <span className="lg:hidden"> · loading more as you scroll</span>}
        </span>
        <div className="h-1 w-40 rounded bg-[#e2e3ef] sm:w-[220px]" aria-hidden="true">
          <div className="h-1 rounded bg-indigo" style={{ width: `${pagination.total ? (shown / pagination.total) * 100 : 0}%` }} />
        </div>
        {state === 'failed' ? (
          <button
            type="button"
            onClick={() => { setState('idle'); loadMore(); }}
            className="mt-1 h-[46px] cursor-pointer rounded-[13px] border-[1.5px] border-indigo bg-white px-[26px] text-sm font-bold text-indigo"
          >
            Couldn’t load more, try again
          </button>
        ) : !done && (
          <button
            type="button"
            onClick={loadMore}
            disabled={state === 'loading'}
            className="mt-1 hidden h-[46px] cursor-pointer rounded-[13px] border-[1.5px] border-indigo bg-white px-[26px] text-sm font-bold text-indigo transition-colors hover:bg-indigo hover:text-white disabled:opacity-60 lg:block"
          >
            {state === 'loading' ? 'Loading…' : 'Load more products'}
          </button>
        )}
      </div>
    </>
  );
}
