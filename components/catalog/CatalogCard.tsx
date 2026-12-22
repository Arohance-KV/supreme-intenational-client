import Link from 'next/link';
import Image from 'next/image';
import WishlistButton from '@/components/WishlistButton';
import AddToCartMini from '@/components/AddToCartMini';
import { formatInr, type Product } from '@/lib/catalog';
import { Icon, categoryIcon, tone } from './visuals';

// Products-page card, three layouts from the design:
//   shelf: bare tile in a browse shelf (no card chrome)
//   grid:  white card in the results grid
//   list:  wide row in the results list view

function seedIndex(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function pricing(p: Product) {
  const hasMrp = p.minPrice > 0 && p.originalMinPrice > p.minPrice;
  return {
    price: p.minPrice > 0 ? formatInr(p.minPrice) : 'On request',
    mrp: hasMrp ? formatInr(p.originalMinPrice) : '',
    off: hasMrp ? `${Math.round((1 - p.minPrice / p.originalMinPrice) * 100)}% off` : '',
  };
}

// Real photo when there is one; otherwise the design's tinted tile with a line icon.
function Picture({ product, sizes, iconSize }: { product: Product; sizes: string; iconSize: string | number }) {
  const src = product.images[0];
  if (src) {
    return <Image src={src} alt={product.name} fill className="object-contain" sizes={sizes} />;
  }
  const [bg, ink] = tone(seedIndex(product.slug));
  return (
    <span className="absolute inset-0 flex items-center justify-center" style={{ background: bg }}>
      <Icon name={categoryIcon(product.category ?? product.name)} size={iconSize} stroke={ink} width={1.1} />
    </span>
  );
}

function Badge({ label, className = '' }: { label: string; className?: string }) {
  return (
    <span className={`font-jbmono absolute z-[1] rounded-full bg-white px-2 py-[3px] text-[10px] font-medium text-indigo ${className}`}>
      {label}
    </span>
  );
}

export default function CatalogCard({ product, layout }: { product: Product; layout: 'shelf' | 'grid' | 'list' }) {
  const href = `/products/${product.slug}`;
  const { price, mrp, off } = pricing(product);

  if (layout === 'shelf') {
    return (
      <div className="group flex min-w-0 flex-col gap-[7px]">
        <Link
          href={href}
          className="relative block aspect-square overflow-hidden rounded-[14px] bg-[#f5f6fa] transition-shadow group-hover:shadow-[0_10px_26px_rgba(34,36,90,.14)]"
        >
          <Picture product={product} sizes="(max-width: 640px) 45vw, 200px" iconSize="38%" />
          {product.badge && <Badge label={product.badge.label} className="left-2.5 top-2.5" />}
        </Link>
        <Link
          href={href}
          className="line-clamp-2 min-h-[35px] text-[13.5px] font-semibold leading-[1.3] text-ink no-underline group-hover:text-indigo"
        >
          {product.name}
        </Link>
        <div className="flex flex-wrap items-baseline gap-x-[7px] gap-y-0.5">
          <span className="text-base font-extrabold text-ink">{price}</span>
          {mrp && (
            <>
              <span className="text-xs text-[#6e7091] line-through">{mrp}</span>
              <span className="text-xs font-bold text-[#0f7c72]">{off}</span>
            </>
          )}
        </div>
        {/* mt-auto: shelf rows are grids, so buttons line up when a price wraps. */}
        <div className="mt-auto pt-1">
          <AddToCartMini slug={product.slug} variant="outline" className="h-9 w-full sm:h-[38px]" />
        </div>
      </div>
    );
  }

  if (layout === 'list') {
    return (
      <div className="group relative flex flex-wrap items-center gap-[18px] rounded-2xl border border-line bg-white p-3 transition-shadow hover:border-[#d6d8ec] hover:shadow-[0_14px_34px_rgba(34,36,90,.13)]">
        <Link href={href} className="relative block h-[120px] w-[120px] shrink-0 overflow-hidden rounded-xl bg-[#f5f6fa]">
          <Picture product={product} sizes="120px" iconSize={48} />
          {product.badge && <Badge label={product.badge.label} className="left-2 top-2" />}
        </Link>
        <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-1.5">
          <Link href={href} className="text-base font-bold text-ink no-underline group-hover:text-indigo">
            {product.name}
          </Link>
          {product.category && <div className="text-[13px] text-slate">{product.category}</div>}
        </div>
        <div className="flex flex-[0_0_200px] flex-col items-end gap-1">
          <div className="flex items-baseline gap-[7px]">
            {mrp && <span className="text-xs text-[#6e7091] line-through">{mrp}</span>}
            <span className="text-xl font-extrabold text-ink">{price}</span>
          </div>
          {off && <span className="text-xs font-bold text-[#0f7c72]">{off}</span>}
          <span className="font-jbmono text-[10.5px] text-[#6e7091]">tentative price</span>
          <div className="mt-1.5 flex items-center gap-2">
            <WishlistButton productId={product._id} className="h-10 w-10 ring-1 ring-inset ring-line" />
            <AddToCartMini slug={product.slug} variant="outline" className="h-10 px-[22px]" />
          </div>
        </div>
      </div>
    );
  }

  // grid
  return (
    <div className="group relative flex flex-col gap-1.5 rounded-[14px] border border-line bg-white p-2 transition-shadow hover:border-[#d6d8ec] hover:shadow-[0_14px_34px_rgba(34,36,90,.13)] sm:gap-[7px] sm:rounded-2xl sm:p-2.5">
      <Link href={href} className="relative block aspect-square overflow-hidden rounded-[10px] bg-[#f5f6fa] sm:rounded-xl">
        <Picture product={product} sizes="(max-width: 640px) 45vw, 220px" iconSize="40%" />
        {product.badge && <Badge label={product.badge.label} className="left-1.5 top-1.5 sm:left-2 sm:top-2" />}
      </Link>
      <WishlistButton
        productId={product._id}
        className="absolute right-3 top-3 h-[30px] w-[30px] sm:right-4 sm:top-4 sm:h-8 sm:w-8"
      />
      <Link
        href={href}
        className="mt-0.5 line-clamp-2 min-h-[34px] text-[13px] font-semibold leading-[1.3] text-ink no-underline group-hover:text-indigo sm:min-h-[35px] sm:text-[13.5px]"
      >
        {product.name}
      </Link>
      <div className="flex flex-wrap items-baseline gap-x-1.5 sm:gap-x-[7px]">
        <span className="text-[15px] font-extrabold text-ink sm:text-base">{price}</span>
        {mrp && (
          <>
            <span className="text-[11px] text-[#6e7091] line-through sm:text-xs">{mrp}</span>
            <span className="text-[11px] font-bold text-[#0f7c72] sm:text-xs">{off}</span>
          </>
        )}
      </div>
      <div className="font-jbmono -mt-[3px] text-[10.5px] text-[#6e7091]">tentative price</div>
      <div className="mt-auto pt-0.5">
        <AddToCartMini slug={product.slug} variant="outline" className="h-9 w-full sm:h-[38px]" />
      </div>
    </div>
  );
}
