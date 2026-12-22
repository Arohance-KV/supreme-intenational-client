'use client';

import { useId, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import DcPhoto from '@/components/DcPhoto';
import { formatInr, getBestsellers, getCategories, getProducts, type Category, type Product } from '@/lib/catalog';

// Module-level caches, survive re-mounts across client-side navigation.
let _catsCache: Category[] | null = null;
let _bestCache: Product[] | null = null;
const _productsCache: Record<string, Product[]> = {};

const RAIL_ITEMS = 4;
// Hover must rest this long on a category before the rail switches to it, so sweeping
// the cursor across the index on the way to a link doesn't flicker the rail.
const PREVIEW_DELAY = 180;

// Alphabetical groups for the A–Z index: [letter, categories][]
function groupByLetter(list: Category[]): [string, Category[]][] {
  const groups = new Map<string, Category[]>();
  for (const c of [...list].sort((a, b) => a.name.localeCompare(b.name))) {
    const letter = c.name.charAt(0).toUpperCase();
    groups.set(letter, [...(groups.get(letter) ?? []), c]);
  }
  return [...groups];
}

export default function NavProductsMenu({ active }: { active?: boolean }) {
  const router = useRouter();
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [cats, setCats] = useState<Category[] | null>(_catsCache);
  const [best, setBest] = useState<Product[] | null>(_bestCache);
  const [products, setProducts] = useState<Record<string, Product[]>>(_productsCache);
  const [preview, setPreview] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hovering = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const previewTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function loadProducts(slug: string) {
    if (_productsCache[slug] !== undefined) return;
    getProducts(`?category=${encodeURIComponent(slug)}&limit=${RAIL_ITEMS}`)
      .then(({ products: list }) => {
        _productsCache[slug] = list;
        setProducts((p) => ({ ...p, [slug]: list }));
      })
      .catch(() => {
        _productsCache[slug] = [];
        setProducts((p) => ({ ...p, [slug]: [] }));
      });
  }

  function showPreview(slug: string) {
    setPreview(slug);
    loadProducts(slug);
  }

  function hoverCategory(slug: string) {
    if (previewTimer.current) clearTimeout(previewTimer.current);
    previewTimer.current = setTimeout(() => showPreview(slug), PREVIEW_DELAY);
  }

  function cancelHover() {
    if (previewTimer.current) clearTimeout(previewTimer.current);
  }

  function openMenu() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
    if (!_catsCache) {
      getCategories()
        // An empty category only leads to an empty listing. Unknown count (older API) stays.
        .then((all) => { const list = all.filter((c) => c.productCount !== 0); _catsCache = list; setCats(list); })
        .catch(() => { _catsCache = []; setCats([]); });
    }
    if (!_bestCache) {
      getBestsellers()
        .then((list) => { _bestCache = list; setBest(list); })
        .catch(() => { _bestCache = []; setBest([]); });
    }
  }

  function close() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    cancelHover();
    setOpen(false);
    setPreview(null);
    setQuery('');
  }

  // Small grace period so moving the cursor from trigger → panel doesn't close it.
  // Stays open while the filter holds text and focus: the user is typing, not leaving.
  function scheduleClose() {
    hovering.current = false;
    cancelHover();
    if (query && document.activeElement === inputRef.current) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(close, 150);
  }

  // Tabbing out of the menu closes it; a click on the panel's own padding doesn't.
  function onBlur(e: FocusEvent<HTMLDivElement>) {
    if (hovering.current) return;
    if (!wrapRef.current?.contains(e.relatedTarget as Node | null)) close();
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Escape' && open) {
      close();
      triggerRef.current?.focus();
    }
  }

  const q = query.trim().toLowerCase();
  const matches = cats ? (q ? cats.filter((c) => c.name.toLowerCase().includes(q)) : cats) : [];
  const groups = groupByLetter(matches);
  const searchHref = `/products?search=${encodeURIComponent(query.trim())}`;

  // Enter in the filter: a single match opens that category, anything else searches products.
  function onFilterKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key !== 'Enter' || !q) return;
    e.preventDefault();
    router.push(matches.length === 1 ? `/products?category=${matches[0].slug}` : searchHref);
    close();
  }

  const previewCat = preview ? cats?.find((c) => c.slug === preview) : undefined;
  const railItems = (previewCat ? products[previewCat.slug] : best ?? undefined)?.slice(0, RAIL_ITEMS);

  return (
    // Not `relative`: the panel positions against the header bar, so it spans the bar's width.
    <div
      ref={wrapRef}
      onMouseEnter={() => { hovering.current = true; openMenu(); }}
      onMouseLeave={scheduleClose}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
    >
      <Link
        ref={triggerRef}
        href="/products"
        aria-expanded={open}
        aria-controls={panelId}
        onFocus={openMenu}
        onClick={close}
        className={`inline-flex items-center gap-1 rounded-[10px] px-3 py-2 text-sm no-underline ${active ? 'bg-[rgba(42,43,106,.07)] font-semibold text-ink' : 'font-medium text-slate'}`}
      >
        Products
        <svg
          width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </Link>

      {/* Mega-menu panel. pt-2 instead of a margin: the padding is part of the hover target,
          so the cursor crossing the gap below the bar never leaves the menu. */}
      <div
        id={panelId}
        className={`absolute inset-x-0 top-full z-50 pt-2 transition-[opacity,transform,visibility] duration-200 ease-out ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
        }`}
      >
        {/* Capped to the window: with every category listed the panel runs long,
            and even while invisible it hangs off the sticky header and stretches the page. */}
        <div className="flex max-h-[calc(100vh-7rem)] overflow-hidden rounded-[20px] border border-[#e6e7f2] bg-white shadow-[0_24px_60px_rgba(34,36,90,.18)]">
          <div className="flex min-w-0 flex-1 flex-col">
            {/* Header: title, filter, all products */}
            <div className="flex items-center gap-4 border-b border-[#eceef6] px-6 py-4">
              <p className="text-[15px] font-bold text-ink">
                Shop by category
                {cats && cats.length > 0 && (
                  <span className="ml-2 font-jbmono text-[12px] font-medium text-muted">{cats.length}</span>
                )}
              </p>
              <label className="relative ml-auto block">
                <span className="sr-only">Find a category</span>
                <svg
                  width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
                  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                >
                  <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onFilterKey}
                  placeholder="Find a category"
                  autoComplete="off"
                  className="h-10 w-[240px] rounded-full border border-[#dcdeee] bg-[#f6f7fb] pl-10 pr-4 text-[13.5px] text-ink outline-none transition-colors placeholder:text-muted focus:border-ink focus:bg-white xl:w-[280px]"
                />
              </label>
              <Link
                href="/products?all=1"
                onClick={close}
                className="shrink-0 text-[13px] font-semibold text-indigo no-underline hover:text-[#3a3c98]"
              >
                View all products →
              </Link>
            </div>

            {/* A–Z index. Letter groups stay whole inside a column. */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-5">
              {cats === null ? (
                <div className="columns-[12.5rem] gap-x-6">
                  {Array.from({ length: 24 }, (_, n) => (
                    <div key={n} className="mb-3 h-4 animate-pulse rounded bg-[#eceef6]" style={{ width: `${55 + ((n * 37) % 40)}%` }} />
                  ))}
                </div>
              ) : cats.length === 0 ? (
                <p className="text-sm text-muted">Categories couldn’t be loaded. <Link href="/products" onClick={close} className="font-semibold text-indigo">Browse products</Link></p>
              ) : groups.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-[14px] text-slate">No category matches “{query.trim()}”.</p>
                  <Link href={searchHref} onClick={close} className="mt-2 inline-block text-[13.5px] font-semibold text-indigo no-underline hover:text-[#3a3c98]">
                    Search products for “{query.trim()}” →
                  </Link>
                </div>
              ) : (
                <div className="columns-[12.5rem] gap-x-6">
                  {groups.map(([letter, items]) => (
                    <div key={letter} className="mb-3 flex break-inside-avoid gap-2.5">
                      <span aria-hidden="true" className="w-3.5 shrink-0 pt-[6px] font-jbmono text-[11px] font-semibold text-[#b3b5cc]">
                        {letter}
                      </span>
                      <ul className="min-w-0 flex-1">
                        {items.map((c) => (
                          <li key={c._id}>
                            <Link
                              href={`/products?category=${c.slug}`}
                              onClick={close}
                              onMouseEnter={() => hoverCategory(c.slug)}
                              onMouseLeave={cancelHover}
                              onFocus={() => showPreview(c.slug)}
                              className={`block py-[4px] text-[13.5px] leading-snug no-underline decoration-[#cfd1e6] underline-offset-4 hover:text-ink hover:underline ${
                                c.slug === preview ? 'text-ink underline' : 'text-slate'
                              }`}
                            >
                              {c.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Rail: bestsellers until a category is previewed, then its top picks. */}
          <aside className="hidden w-[300px] shrink-0 flex-col overflow-y-auto overscroll-contain border-l border-[#eceef6] bg-[#f6f7fb] p-5 xl:flex">
            <p className="text-[11px] font-bold uppercase tracking-[.08em] text-muted">
              {previewCat ? 'Top picks' : 'Bestsellers'}
            </p>
            <p className="mt-1 line-clamp-1 text-[15px] font-bold text-ink">
              {previewCat ? previewCat.name : 'Popular with teams'}
            </p>

            {railItems === undefined ? (
              <ul className="mt-4 space-y-3" aria-hidden="true">
                {Array.from({ length: RAIL_ITEMS }, (_, n) => (
                  <li key={n} className="flex gap-3">
                    <div className="h-16 w-16 shrink-0 animate-pulse rounded-xl bg-[#e6e7f2]" />
                    <div className="flex-1 pt-1.5">
                      <div className="h-3 w-4/5 animate-pulse rounded bg-[#e6e7f2]" />
                      <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-[#e6e7f2]" />
                    </div>
                  </li>
                ))}
              </ul>
            ) : railItems.length === 0 ? (
              <p className="mt-4 text-[13px] text-muted">Nothing listed here yet.</p>
            ) : (
              <ul className="mt-4 space-y-2">
                {railItems.map((p) => (
                  <li key={p._id}>
                    <Link
                      href={`/products/${p.slug}`}
                      onClick={close}
                      className="group -mx-2 flex items-center gap-3 rounded-xl p-2 no-underline transition-colors hover:bg-white"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white">
                        {p.images[0] ? (
                          <Image src={p.images[0]} alt="" fill sizes="64px" className="object-contain p-1.5" />
                        ) : (
                          <DcPhoto seed={p.slug} className="absolute inset-0" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink group-hover:text-indigo">{p.name}</p>
                        <p className="mt-0.5 text-[12.5px] text-slate">{p.minPrice > 0 ? formatInr(p.minPrice) : 'On request'}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {/* Only for a previewed category: the header already links to all products. */}
            {previewCat && (
              <Link
                href={`/products?category=${previewCat.slug}`}
                onClick={close}
                className="mt-auto pt-4 text-[13px] font-semibold text-indigo no-underline hover:text-[#3a3c98]"
              >
                View all {previewCat.name} →
              </Link>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
