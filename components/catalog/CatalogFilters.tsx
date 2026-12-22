'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DISPLAY_PARAMS, type Attribute, type AttributeValue } from '@/lib/catalog';
import { BUDGETS } from './visuals';

const NON_FILTER_KEYS = new Set(['sort', 'page', 'limit', ...DISPLAY_PARAMS]);
const CATS_COLLAPSED = 8;
const VALUES_COLLAPSED = { check: 6, chip: 12, swatch: 16 };

const COLOR_NAMES: Record<string, string> = {
  black: '#1d1d22', white: '#ffffff', grey: '#8a8f99', gray: '#8a8f99', silver: '#c0c4cc', steel: '#b9bec8',
  navy: '#24305e', 'navy blue': '#24305e', blue: '#3a7bd5', 'royal blue': '#2a52be', 'sky blue': '#7fb8e6',
  red: '#c8383b', maroon: '#7a1f2b', green: '#2f8a5b', olive: '#6b7a3a', yellow: '#f2c230', orange: '#ee7d2b',
  pink: '#e889a8', purple: '#7a4fb5', violet: '#7a4fb5', brown: '#7b5137', beige: '#e3d5b8', cream: '#f3ead3',
  gold: '#c9a43a', golden: '#c9a43a', copper: '#b87333', 'rose gold': '#c98f7d', teal: '#138a7e',
};

function swatchColor(v: AttributeValue): string | null {
  const m = v.meta ?? {};
  const fromMeta = m.hex ?? m.color ?? m.colour ?? m.code;
  if (fromMeta && /^#?[0-9a-f]{3}([0-9a-f]{3})?$/i.test(fromMeta)) return fromMeta.startsWith('#') ? fromMeta : '#' + fromMeta;
  return COLOR_NAMES[v.label.trim().toLowerCase()] ?? null;
}

const lo = (i: number) => BUDGETS[i].min ?? 0;
const hi = (i: number) => BUDGETS[i].max ?? Infinity;

const sectionCls = 'border-b border-[#eceef6] py-4 last:border-b-0';
const h3Cls = 'mb-2.5 mt-0 text-[13px] font-extrabold text-ink';
const checkRowCls = 'flex cursor-pointer items-center gap-2.5 py-1.5 text-[13.5px]';
const checkboxCls = 'm-0 h-4 w-4 shrink-0 cursor-pointer accent-indigo';
const linkBtnCls = 'cursor-pointer border-0 bg-transparent px-0 py-1.5 text-[12.5px] font-bold';

// Filter sidebar of the results view (also the mobile filter sheet). Option data
// comes from the server page; the current selection is read from the URL.
export default function CatalogFilters({ categories, attributes, bounds }: {
  categories: { name: string; slug: string; count?: number }[];
  attributes: Attribute[];
  bounds: { min: number; max: number } | null;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedCats = searchParams.getAll('category');
  const urlMin = searchParams.get('minPrice') ?? '';
  const urlMax = searchParams.get('maxPrice') ?? '';

  const [catQuery, setCatQuery] = useState('');
  const [allCats, setAllCats] = useState(false);
  const [openAttrs, setOpenAttrs] = useState<Record<string, boolean>>({});

  // Price draft follows the URL whenever the URL changes (chip removed, clear all).
  const [seed, setSeed] = useState(`${urlMin}|${urlMax}`);
  const [minPrice, setMinPrice] = useState(urlMin);
  const [maxPrice, setMaxPrice] = useState(urlMax);
  if (seed !== `${urlMin}|${urlMax}`) {
    setSeed(`${urlMin}|${urlMax}`);
    setMinPrice(urlMin);
    setMaxPrice(urlMax);
  }

  const hasFilters = [...searchParams.keys()].some((k) => !NON_FILTER_KEYS.has(k));

  function push(mutate: (p: URLSearchParams) => void) {
    const p = new URLSearchParams(searchParams.toString());
    p.delete('page');
    mutate(p);
    if ([...p.keys()].some((k) => !DISPLAY_PARAMS.has(k))) p.delete('all');
    else p.set('all', '1'); // nothing left: stay on results, don't fall back to browse
    router.push('/products?' + p.toString());
  }

  function toggle(key: string, value: string) {
    push((p) => {
      const cur = p.getAll(key);
      p.delete(key);
      (cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value]).forEach((v) => p.append(key, v));
    });
  }

  function setPrice(min: number | undefined, max: number | undefined) {
    push((p) => {
      if (min && min > 0) p.set('minPrice', String(min)); else p.delete('minPrice');
      if (max !== undefined && Number.isFinite(max)) p.set('maxPrice', String(max)); else p.delete('maxPrice');
    });
  }

  function clearAll() {
    const view = searchParams.get('view');
    router.push('/products?all=1' + (view ? `&view=${view}` : ''));
  }

  // ── Budget chips: a contiguous span of presets that maps onto min/max ──
  const priceSet = urlMin !== '' || urlMax !== '';
  const curLo = urlMin === '' ? 0 : Number(urlMin);
  const curHi = urlMax === '' ? Infinity : Number(urlMax);
  const chipOn = BUDGETS.map((_, i) => priceSet && lo(i) >= curLo && hi(i) <= curHi);
  const onIdx = chipOn.flatMap((on, i) => (on ? [i] : []));

  function clickBudget(i: number) {
    const first = onIdx[0];
    const last = onIdx[onIdx.length - 1];
    let span: [number, number] | null;
    if (onIdx.length === 0) span = [i, i];
    else if (chipOn[i]) {
      if (onIdx.length === 1) span = null;
      else if (i === first) span = [first + 1, last];
      else if (i === last) span = [first, last - 1];
      else span = [i, i];
    } else span = [Math.min(i, first), Math.max(i, last)];
    if (!span) setPrice(undefined, undefined);
    else setPrice(BUDGETS[span[0]].min, BUDGETS[span[1]].max);
  }

  // ── Slider ──
  const hasBounds = !!bounds && bounds.max > bounds.min;
  const bLo = bounds?.min ?? 0;
  const bHi = bounds?.max ?? 0;
  const sLo = minPrice === '' ? bLo : Math.max(bLo, Math.min(Number(minPrice), bHi));
  const sHi = maxPrice === '' ? bHi : Math.min(bHi, Math.max(Number(maxPrice), bLo));
  const pct = (v: number) => ((v - bLo) / (bHi - bLo)) * 100;

  function commitPrice() {
    const mn = minPrice === '' ? undefined : Number(minPrice);
    const mx = maxPrice === '' ? undefined : Number(maxPrice);
    // A value sitting at the catalogue bound means "no limit".
    setPrice(mn !== undefined && mn > bLo ? mn : undefined, mx !== undefined && (!hasBounds || mx < bHi) ? mx : undefined);
  }

  // ── Categories ──
  const q = catQuery.trim().toLowerCase();
  const matching = q ? categories.filter((c) => c.name.toLowerCase().includes(q)) : categories;
  const shownCats = q || allCats
    ? matching
    : matching.filter((c, i) => i < CATS_COLLAPSED || selectedCats.includes(c.slug));
  const hiddenCount = matching.length - shownCats.length;

  return (
    <div className="font-display rounded-[18px] border border-line bg-white px-[18px] pb-2 pt-[18px]">
      <div className="flex items-center justify-between border-b border-[#eceef6] pb-3.5">
        <h2 className="m-0 text-[15px] font-extrabold text-ink">Filters</h2>
        {hasFilters && (
          <button type="button" onClick={clearAll} className={`${linkBtnCls} text-[#0f7c72] hover:text-indigo`}>Clear all</button>
        )}
      </div>

      {/* Category */}
      <div className={sectionCls}>
        <h3 className={h3Cls}>Category</h3>
        {categories.length > CATS_COLLAPSED && (
          <>
            <label htmlFor="cat-find" className="sr-only">Find a category</label>
            <input
              id="cat-find"
              type="search"
              value={catQuery}
              onChange={(e) => setCatQuery(e.target.value)}
              placeholder="Find a category"
              className="mb-2 h-9 w-full rounded-[10px] border border-line bg-[#f7f8fc] px-3 text-[13px] text-ink outline-none placeholder:text-[#6e7091] focus:border-indigo"
            />
          </>
        )}
        {shownCats.length === 0 && <p className="my-1.5 text-[13px] text-slate">No matching categories</p>}
        <div className={shownCats.length > CATS_COLLAPSED + 2 ? 'max-h-72 overflow-y-auto overscroll-contain pr-1' : ''}>
          {shownCats.map((c) => {
            const on = selectedCats.includes(c.slug);
            return (
              <label key={c.slug} className={`${checkRowCls} ${on ? 'font-bold text-ink' : 'font-medium text-[#3c3e62]'}`}>
                <input type="checkbox" checked={on} onChange={() => toggle('category', c.slug)} className={checkboxCls} />
                <span className="flex-1">{c.name}</span>
                {c.count !== undefined && <span className="font-jbmono text-[11px] text-[#6e7091]">{c.count.toLocaleString('en-IN')}</span>}
              </label>
            );
          })}
        </div>
        {!q && (hiddenCount > 0 || allCats) && categories.length > CATS_COLLAPSED && (
          <button type="button" onClick={() => setAllCats((v) => !v)} className={`${linkBtnCls} mt-1 text-indigo`}>
            {allCats ? 'Show fewer' : `+ ${hiddenCount} more categories`}
          </button>
        )}
      </div>

      {/* Price per piece */}
      <div className={sectionCls}>
        <h3 className={h3Cls}>Price per piece</h3>
        <div className="mb-3.5 flex flex-wrap gap-1.5">
          {BUDGETS.map((b, i) => (
            <button
              key={b.label}
              type="button"
              aria-pressed={chipOn[i]}
              onClick={() => clickBudget(i)}
              className={`cursor-pointer rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                chipOn[i] ? 'border-indigo bg-indigo text-white' : 'border-[#dcdeee] bg-white text-ink hover:border-indigo'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
        {hasBounds && (
          <div className="dual-range catalog mx-1.5">
            <div className="track" />
            <div className="fill" style={{ left: `${pct(sLo)}%`, width: `${pct(sHi) - pct(sLo)}%` }} />
            <input
              type="range" min={bLo} max={bHi} value={sLo}
              onChange={(e) => setMinPrice(String(Math.min(Number(e.target.value), sHi)))}
              onPointerUp={commitPrice} onKeyUp={commitPrice}
              aria-label="Minimum price"
            />
            <input
              type="range" min={bLo} max={bHi} value={sHi}
              onChange={(e) => setMaxPrice(String(Math.max(Number(e.target.value), sLo)))}
              onPointerUp={commitPrice} onKeyUp={commitPrice}
              aria-label="Maximum price"
            />
          </div>
        )}
        <div className="mt-3 flex items-center gap-2">
          {([['Minimum price', minPrice, setMinPrice, 'Min'], ['Maximum price', maxPrice, setMaxPrice, 'Max']] as const).map(([label, val, set, ph], i) => (
            <span key={label} className="contents">
              {i === 1 && <span className="text-[#6e7091]" aria-hidden="true">–</span>}
              <label className="flex h-[34px] flex-1 items-center gap-1 rounded-[10px] border border-line px-2.5 text-[12.5px] text-slate focus-within:border-indigo">
                ₹
                <input
                  type="number" inputMode="numeric" min={0} placeholder={ph} value={val}
                  onChange={(e) => set(e.target.value)}
                  onBlur={commitPrice}
                  onKeyDown={(e) => e.key === 'Enter' && commitPrice()}
                  aria-label={label}
                  className="w-full min-w-0 border-0 bg-transparent text-[12.5px] font-semibold text-ink outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
              </label>
            </span>
          ))}
        </div>
      </div>

      {/* Attribute filters */}
      {attributes.map((attr) => {
        const values = attr.values.filter((v) => v.isActive);
        if (values.length === 0) return null;
        const chosen = searchParams.getAll(attr.slug);
        const title = attr.unit ? `${attr.name} (${attr.unit})` : attr.name;
        const kind = /colou?r/i.test(attr.name) ? 'swatch' : attr.unit ? 'chip' : 'check';

        // Real catalogues carry hundreds of values per attribute: show a few (plus anything
        // selected), and when expanded keep the group in its own scroll box.
        const open = openAttrs[attr._id] ?? false;
        const limit = VALUES_COLLAPSED[kind];
        const shown = open ? values : values.filter((v, i) => i < limit || chosen.includes(v.slug));
        const box = open && values.length > limit ? 'max-h-64 overflow-y-auto overscroll-contain pr-1' : '';

        return (
          <div key={attr._id} className={sectionCls}>
            <h3 className={`${h3Cls} ${kind === 'check' ? 'mb-1.5' : ''}`}>{title}</h3>
            {kind === 'check' ? (
              <div className={box}>
                {shown.map((v) => (
                  <label key={v._id} className={`${checkRowCls} text-[#3c3e62]`}>
                    <input type="checkbox" checked={chosen.includes(v.slug)} onChange={() => toggle(attr.slug, v.slug)} className={checkboxCls} />
                    <span className="flex-1">{v.label}</span>
                  </label>
                ))}
              </div>
            ) : (
              <div className={`flex flex-wrap items-center ${kind === 'swatch' ? 'gap-2.5 p-1' : 'gap-1.5'} ${box}`}>
                {shown.map((v) => {
                  const on = chosen.includes(v.slug);
                  const hex = kind === 'swatch' ? swatchColor(v) : null;
                  return hex ? (
                    <button
                      key={v._id}
                      type="button"
                      aria-label={v.label}
                      aria-pressed={on}
                      title={v.label}
                      onClick={() => toggle(attr.slug, v.slug)}
                      className="h-[30px] w-[30px] cursor-pointer rounded-full border border-[rgba(22,23,58,.18)] p-0"
                      style={{ background: hex, boxShadow: on ? '0 0 0 2px #fff, 0 0 0 4px #2a2b6a' : 'none' }}
                    />
                  ) : (
                    <ValueChip key={v._id} label={v.label} on={on} onClick={() => toggle(attr.slug, v.slug)} />
                  );
                })}
              </div>
            )}
            {(open || values.length > shown.length) && (
              <button
                type="button"
                onClick={() => setOpenAttrs((s) => ({ ...s, [attr._id]: !open }))}
                className={`${linkBtnCls} mt-1 text-indigo`}
              >
                {open ? 'Show fewer' : `+ ${values.length - shown.length} more`}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ValueChip({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`cursor-pointer rounded-[10px] border px-3 py-1.5 text-xs font-semibold transition-colors ${
        on ? 'border-indigo bg-indigo text-white' : 'border-[#dcdeee] bg-white text-ink hover:border-indigo'
      }`}
    >
      {label}
    </button>
  );
}
