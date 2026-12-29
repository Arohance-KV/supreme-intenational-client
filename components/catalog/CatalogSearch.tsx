'use client';

import { useEffect, useId, useState, type FormEvent, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { DISPLAY_PARAMS, formatInr, searchSuggestions, type Product } from '@/lib/catalog';
import { isListKey, queryString, readList, writeList } from '@/lib/catalogParams';
import { useOptionalCatalogUrl } from './CatalogUrl';
import { SearchIcon } from './visuals';

const KEEP = '__keep';
// Suggestions start at this many characters, this long after the last keystroke.
const MIN_CHARS = 2;
const DEBOUNCE_MS = 250;
const MAX_CATEGORIES = 3;

type Suggestions = { products: Product[]; total: number };
type Option =
  | { kind: 'search'; q: string }
  | { kind: 'category'; slug: string; name: string }
  | { kind: 'product'; product: Product };

// Search box with a category scope picker and type-ahead. Typing suggests matching
// categories and products (debounced, stale requests cancelled); Enter or the button runs
// the full search. The scope picker is desktop-only, as in the design.
export default function CatalogSearch({ categories, placeholder }: {
  categories: { name: string; slug: string }[];
  placeholder: string;
}) {
  const router = useRouter();
  const committed = useSearchParams();
  // On the results view, go through the shared filter state so the grid shows it's loading
  // and the sidebar and chips update at once. The browse view has no such state.
  const nav = useOptionalCatalogUrl();
  const params = nav?.params ?? committed;
  const urlSearch = params.get('search') ?? '';
  const selected = readList(params, 'category');
  const urlScope = selected.length > 1 ? KEEP : selected[0] ?? '';

  const [term, setTerm] = useState(urlSearch);
  const [scope, setScope] = useState(urlScope);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  // Re-seed the fields when the URL changes underneath (chip removed, category picked).
  const urlKey = `${urlSearch}|${urlScope}`;
  const [seed, setSeed] = useState(urlKey);
  if (seed !== urlKey) {
    setSeed(urlKey);
    setTerm(urlSearch);
    setScope(urlScope);
    setOpen(false);
  }

  // ── Type-ahead ──
  const q = term.trim();
  const scopeSlugs = scope === KEEP ? selected : scope ? [scope] : [];
  // One cache entry per scope + term (case doesn't change the match), kept for the visit.
  const key = q.length >= MIN_CHARS ? `${scopeSlugs.join(',')}\n${q.toLowerCase()}` : '';
  const [cache, setCache] = useState<Record<string, Suggestions | 'error'>>({});
  const [lastKey, setLastKey] = useState('');
  const cached = key !== '' && key in cache;

  useEffect(() => {
    if (!key || cached) return;
    const [cats, text] = key.split('\n');
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      searchSuggestions(text, cats ? cats.split(',') : [], ctrl.signal)
        .then((r) => {
          setCache((c) => ({ ...c, [key]: r }));
          setLastKey(key);
        })
        .catch(() => {
          if (!ctrl.signal.aborted) setCache((c) => ({ ...c, [key]: 'error' }));
        });
    }, DEBOUNCE_MS);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [key, cached]);

  const hit = key ? cache[key] : undefined;
  const loading = key !== '' && hit === undefined;
  // While the next term loads, keep the last results up (dimmed) instead of flickering empty.
  const prev = loading ? cache[lastKey] : undefined;
  const shown: Suggestions | undefined =
    hit && hit !== 'error' ? hit : prev && prev !== 'error' ? prev : undefined;

  const lower = q.toLowerCase();
  const catMatches = scope === '' && q.length >= MIN_CHARS
    ? categories.filter((c) => c.name.toLowerCase().includes(lower)).slice(0, MAX_CATEGORIES)
    : [];
  const options: Option[] = q.length >= MIN_CHARS
    ? [
        { kind: 'search', q },
        ...catMatches.map((c) => ({ kind: 'category' as const, slug: c.slug, name: c.name })),
        ...(shown?.products ?? []).map((product) => ({ kind: 'product' as const, product })),
      ]
    : [];
  const expanded = open && options.length > 0;

  // ── Navigation ──
  const navigate = (mutate: (p: URLSearchParams) => void) => {
    setOpen(false);
    if (nav) return nav.update(mutate);
    const p = new URLSearchParams(committed.toString());
    mutate(p);
    p.delete('page');
    if ([...p.keys()].some((k) => !DISPLAY_PARAMS.has(k))) p.delete('all');
    const qs = queryString(p);
    router.push(qs ? '/products?' + qs : '/products');
  };
  // Attribute filters belong to one category, so a new scope drops them.
  const setCategory = (p: URLSearchParams, slugs: string[]) => {
    const before = readList(p, 'category').join(',');
    writeList(p, 'category', slugs);
    if (before !== slugs.join(',')) {
      for (const k of new Set(p.keys())) if (isListKey(k) && k !== 'category') p.delete(k);
    }
  };
  const runSearch = (text: string) =>
    navigate((p) => {
      if (text) p.set('search', text); else p.delete('search');
      if (scope !== KEEP) setCategory(p, scope ? [scope] : []);
    });

  const pick = (o: Option) => {
    if (o.kind === 'search') runSearch(o.q);
    else if (o.kind === 'category') navigate((p) => { p.delete('search'); setCategory(p, [o.slug]); });
    else {
      setOpen(false);
      router.push(`/products/${o.product.slug}`);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    runSearch(q);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!options.length) return;
      e.preventDefault();
      if (!open) { setOpen(true); return; }
      const step = e.key === 'ArrowDown' ? 1 : -1;
      // -1 is the text box itself, between the last option and the first.
      setActive((i) => ((i + 1 + step + options.length + 1) % (options.length + 1)) - 1);
    } else if (e.key === 'Enter' && expanded && active >= 0 && active < options.length) {
      e.preventDefault();
      pick(options[active]);
    } else if (e.key === 'Escape' && expanded) {
      e.preventDefault(); // keep the text; a second Escape clears it, as usual for a search box
      setOpen(false);
    }
  };

  const listId = useId();
  const optId = (i: number) => `${listId}-${i}`;
  const firstProduct = 1 + catMatches.length;

  return (
    <div
      className="relative min-w-0 flex-1"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <form
        role="search"
        onSubmit={submit}
        className="flex h-12 w-full overflow-hidden rounded-[14px] border-[1.5px] border-indigo bg-white shadow-[0_6px_20px_rgba(34,36,90,.06)] lg:h-[50px]"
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
          role="combobox"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={expanded}
          aria-controls={listId}
          aria-activedescendant={expanded && active >= 0 ? optId(active) : undefined}
          value={term}
          onChange={(e) => {
            setTerm(e.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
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

      {expanded && (
        <div className="absolute inset-x-0 top-full z-40 mt-2 max-h-[min(70vh,520px)] overflow-y-auto rounded-[16px] border border-line bg-white py-1.5 shadow-[0_18px_44px_rgba(34,36,90,.16)]">
          <ul id={listId} role="listbox" aria-label="Search suggestions" className="m-0 list-none p-0">
            {options.map((o, i) => {
              const header =
                i === 1 && o.kind === 'category' ? 'Categories'
                : i === firstProduct && o.kind === 'product' ? 'Products'
                : null;
              return (
                <li key={o.kind === 'product' ? o.product._id : o.kind === 'category' ? 'c:' + o.slug : 'search'} role="presentation">
                  {header && (
                    <div aria-hidden="true" className="font-jbmono px-4 pb-1 pt-2.5 text-[10.5px] uppercase tracking-[.18em] text-slate">
                      {header}
                    </div>
                  )}
                  <div
                    id={optId(i)}
                    role="option"
                    aria-selected={i === active}
                    // mousedown would blur the input (and close the list) before the click lands
                    onMouseDown={(e) => e.preventDefault()}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => pick(o)}
                    className={`mx-1.5 flex cursor-pointer items-center gap-3 rounded-[10px] px-2.5 py-2 ${i === active ? 'bg-[#f0f1f8]' : ''} ${o.kind === 'product' && loading ? 'opacity-60' : ''}`}
                  >
                    <OptionBody option={o} q={q} total={hit && hit !== 'error' ? hit.total : undefined} loading={loading} />
                  </div>
                </li>
              );
            })}
          </ul>
          {!loading && hit && hit !== 'error' && hit.products.length === 0 && (
            <p className="m-0 px-4 pb-2 pt-1 text-[13px] text-slate">No product names match “{q}”.</p>
          )}
        </div>
      )}
    </div>
  );
}

function OptionBody({ option: o, q, total, loading }: { option: Option; q: string; total?: number; loading: boolean }) {
  if (o.kind === 'search') {
    return (
      <>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] bg-[#e8e9f6] text-indigo">
          <SearchIcon />
        </span>
        <span className="min-w-0 flex-1 truncate text-sm text-ink">
          Search for <strong className="font-bold">“{o.q}”</strong>
        </span>
        <span className="shrink-0 text-[12px] text-slate">
          {total !== undefined ? `${total.toLocaleString('en-IN')} product${total !== 1 ? 's' : ''}` : loading ? 'Searching…' : ''}
        </span>
      </>
    );
  }
  if (o.kind === 'category') {
    return (
      <>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] bg-[#e7f4f2] text-[#0f7c72]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z" />
          </svg>
        </span>
        <span className="min-w-0 flex-1 truncate text-sm text-ink"><Highlight text={o.name} q={q} /></span>
        <span className="shrink-0 text-[12px] text-slate">Category</span>
      </>
    );
  }
  const p = o.product;
  return (
    <>
      <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[9px] bg-[#f5f6fa]">
        {p.images[0] && <Image src={p.images[0]} alt="" fill sizes="40px" className="object-contain" />}
      </span>
      <span className="line-clamp-2 min-w-0 flex-1 text-[13.5px] leading-snug text-ink"><Highlight text={p.name} q={q} /></span>
      <span className="shrink-0 text-[13px] font-bold text-ink">{p.minPrice > 0 ? formatInr(p.minPrice) : ''}</span>
    </>
  );
}

// The typed text in bold wherever it occurs in a suggestion.
function Highlight({ text, q }: { text: string; q: string }) {
  const needle = q.toLowerCase();
  if (!needle) return text;
  const hay = text.toLowerCase();
  const parts: { s: string; hit: boolean }[] = [];
  let at = 0;
  for (let i = hay.indexOf(needle); i !== -1; i = hay.indexOf(needle, at)) {
    if (i > at) parts.push({ s: text.slice(at, i), hit: false });
    parts.push({ s: text.slice(i, i + needle.length), hit: true });
    at = i + needle.length;
  }
  if (at < text.length) parts.push({ s: text.slice(at), hit: false });
  return parts.map((part, i) => (part.hit ? <mark key={i} className="bg-transparent font-bold text-indigo">{part.s}</mark> : part.s));
}
