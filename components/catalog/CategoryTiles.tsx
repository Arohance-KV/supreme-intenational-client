'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Icon, categoryIcon, tone } from './visuals';

export interface CategoryTile {
  name: string;
  slug: string;
  count?: number;
}

// "Shop by category" card on the browse view: a scrolling rail of icon tiles,
// "All products" first. The header link expands the rail into a wrapped grid.
export default function CategoryTiles({ categories }: { categories: CategoryTile[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  const tiles = [
    { name: 'All products', href: '/products?all=1', icon: 'all' as const, bg: '#2a2b6a', ink: '#ffffff', on: true, count: undefined as number | undefined },
    ...categories.map((c, i) => {
      const [bg, ink] = tone(i);
      return { name: c.name, href: `/products?category=${encodeURIComponent(c.slug)}`, icon: categoryIcon(c.name), bg, ink, on: false, count: c.count };
    }),
  ];

  return (
    <section aria-labelledby="cat-h" className="rounded-[18px] border border-line bg-white px-3 pb-3.5 pt-4 sm:px-5 sm:pt-[18px]">
      <div className="mb-2.5 flex items-center justify-between gap-3 px-1 sm:px-0">
        <h2 id="cat-h" className="m-0 text-base font-extrabold text-ink">Shop by category</h2>
        {categories.length > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="cursor-pointer border-0 bg-transparent p-1 text-[13px] font-bold text-[#0f7c72] hover:text-indigo"
          >
            {expanded ? 'Show fewer' : `All ${categories.length} categories →`}
          </button>
        )}
      </div>
      <div className="relative">
        <div
          ref={rail}
          className={
            expanded
              ? 'grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-1.5'
              : 'flex gap-1.5 overflow-x-auto scroll-smooth [scrollbar-width:none] lg:pr-12 [&::-webkit-scrollbar]:hidden'
          }
        >
          {tiles.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              aria-current={t.on ? 'page' : undefined}
              className={`flex flex-col items-center gap-[7px] rounded-[14px] px-1 py-2.5 text-ink no-underline transition-colors hover:bg-[#f3f4f9] ${expanded ? '' : 'flex-[0_0_92px] sm:flex-[0_0_102px]'}`}
            >
              <span
                className="flex h-[60px] w-[60px] items-center justify-center rounded-[18px] sm:h-[68px] sm:w-[68px] sm:rounded-[20px]"
                style={{ background: t.bg, boxShadow: t.on ? '0 0 0 3px #fff, 0 0 0 5px #2a2b6a' : 'none' }}
              >
                <Icon name={t.icon} size={28} stroke={t.ink} />
              </span>
              <span className={`text-center text-[12.5px] leading-[1.25] ${t.on ? 'font-extrabold' : 'font-semibold'}`}>{t.name}</span>
              {t.count !== undefined && (
                <span className="font-jbmono text-[10.5px] text-[#6e7091]">{t.count.toLocaleString('en-IN')}</span>
              )}
            </Link>
          ))}
        </div>
        {!expanded && (
          <button
            type="button"
            aria-label="More categories"
            onClick={() => rail.current?.scrollBy({ left: rail.current.clientWidth * 0.8, behavior: 'smooth' })}
            className="absolute right-0 top-[26px] hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-white shadow-[0_6px_18px_rgba(34,36,90,.14)] lg:flex"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2a2b6a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}
