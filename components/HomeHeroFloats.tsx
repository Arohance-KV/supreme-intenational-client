'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import AddToCartMini from '@/components/AddToCartMini';

export interface HeroProduct { name: string; slug: string; image: string; price: number }
export interface HeroCategory { name: string; slug: string; image: string; count: number }

// Placeholder prices (no MRP on file) are stored as 0.99: don't advertise them.
const priceLabel = (p: number) => (p >= 1 ? `₹${Math.round(p).toLocaleString('en-IN')}` : 'Price on request');

// Hero decoration: two glass cards that cross-fade through live featured products
// and categories (passed in from the home server component).
export default function HomeHeroFloats({ products, categories }: { products: HeroProduct[]; categories: HeroCategory[] }) {
  const [fi, setFi] = useState(0);
  const [fade, setFade] = useState(true);
  const steps = Math.max(products.length, categories.length);

  useEffect(() => {
    if (steps < 2) return;
    let swap: ReturnType<typeof setTimeout>;
    const t = setInterval(() => {
      setFade(false);
      swap = setTimeout(() => { setFi((i) => (i + 1) % steps); setFade(true); }, 420);
    }, 3500);
    return () => { clearInterval(t); clearTimeout(swap); };
  }, [steps]);

  const p = products.length ? products[fi % products.length] : null;
  const c = categories.length ? categories[fi % categories.length] : null;
  const fadeCls = `transition-opacity duration-[450ms] ${fade ? 'opacity-100' : 'opacity-0'}`;

  return (
    <div className="relative hidden h-[440px] lg:block">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(86,68,210,.22),rgba(19,184,159,.16)_55%,transparent_72%)] blur-[20px]" />
      {p && (
        <div className="absolute right-0 top-3.5 w-[300px] animate-floaty rounded-3xl border border-white/85 bg-white/[.58] p-[18px] shadow-[0_24px_60px_rgba(34,36,90,.2)] backdrop-blur-[20px] backdrop-saturate-[1.6]">
          <div className={fadeCls}>
            <Link href={`/products/${p.slug}`} className="block text-ink no-underline">
              <div className="mb-3.5 aspect-[4/3] overflow-hidden rounded-2xl bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.name} className="h-full w-full object-contain" />
              </div>
              <div className="mb-2 line-clamp-1 text-[15px] font-bold">{p.name}</div>
              <div className="mb-3.5 leading-[1.1]">
                <span className="text-[18px] font-extrabold">{priceLabel(p.price)}</span>
                {p.price >= 1 && <div className="font-jbmono mt-0.5 text-[10px] text-muted">tentative price</div>}
              </div>
            </Link>
            <AddToCartMini slug={p.slug} />
          </div>
        </div>
      )}
      {c && (
        <Link href={`/products?category=${c.slug}`} className="absolute bottom-[34px] left-0 w-[212px] animate-floaty2 rounded-[20px] border border-white/85 bg-white/[.58] p-4 no-underline shadow-[0_20px_50px_rgba(34,36,90,.18)] backdrop-blur-[20px] backdrop-saturate-[1.6]">
          <div className={fadeCls}>
            <div className="mb-3 flex items-center gap-[11px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.image} alt={c.name} className="h-[46px] w-[46px] flex-none rounded-[13px] bg-white object-cover" />
              <div className="min-w-0">
                <div className="font-jbmono mb-[3px] text-[9px] uppercase tracking-[.12em] text-muted">Category</div>
                <div className="line-clamp-2 text-[15px] font-bold leading-[1.1] tracking-[-.01em] text-ink">{c.name}</div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate">{c.count > 0 ? `${c.count.toLocaleString('en-IN')} products` : 'Browse range'}</span>
              <span className="text-[13px] font-semibold text-accent">Explore →</span>
            </div>
          </div>
        </Link>
      )}
    </div>
  );
}
