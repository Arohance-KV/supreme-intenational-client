import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProductBySlug, getRelated, getCategories, formatInr, livePrice, type Category, type Product } from '@/lib/catalog';
import { ApiError } from '@/lib/api';
import ProductGallery from '@/components/ProductGallery';
import AddToCart from '@/components/AddToCart';
import WishlistButton from '@/components/WishlistButton';
import Reviews from '@/components/Reviews';
import TrackView from '@/components/TrackView';
import DcFooter from '@/components/DcFooter';
import CatalogCard from '@/components/catalog/CatalogCard';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Only a real 404 means "no such product"; anything else is the API having a problem.
const isMissing = (err: unknown) => err instanceof ApiError && err.status === 404;

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  try {
    const { product } = await getProductBySlug(slug);
    return {
      title: product.name,
      description: product.description?.slice(0, 160) ?? product.name,
    };
  } catch (err) {
    return { title: isMissing(err) ? 'Product not found' : 'Supreme International' };
  }
}

const BENEFITS = [
  { t: 'Bulk pricing', d: 'Better rates at scale', path: 'M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z M7.5 7.5h.01' },
  { t: 'Self-serve quote', d: 'Instant branded PDF', path: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z M14 3v5h5 M9 13h6 M9 17h4' },
  { t: 'Custom branding', d: 'Add your logo', path: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z M19 17l.7 1.8 1.8.7-1.8.7L19 22l-.7-1.8-1.8-.7 1.8-.7z' },
];

// Collapsible section (native <details>: works without JS, keyboard and screen-reader ready).
function Section({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group border-b border-[#eceef6]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[16px] font-bold text-ink [&::-webkit-details-marker]:hidden">
        {title}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-slate transition-transform group-open:rotate-180">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  );
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;

  let detail: Awaited<ReturnType<typeof getProductBySlug>>;
  try {
    detail = await getProductBySlug(slug);
  } catch (err) {
    if (isMissing(err)) notFound();
    throw err; // shows app/error.tsx with a retry button
  }

  const { product, variants } = detail;
  // No product photos? Show the variants' photos instead (variants arrive cheapest first).
  const images = product.images.length ? product.images : [...new Set(variants.flatMap((v) => v.images))];

  // Both are best-effort: the page still renders without a category name or a related shelf.
  const [related, categories] = await Promise.all([
    getRelated(slug).catch(() => [] as Product[]),
    getCategories().catch(() => [] as Category[]),
  ]);
  const category = categories.find((c) => c._id === product.category);
  const categoryHref = category ? `/products?category=${encodeURIComponent(category.slug)}` : '/products';

  // Specs come from the variants that can be bought.
  const live = variants.filter((v) => v.isActive);
  const pool = live.length ? live : variants;
  const attrRows: { name: string; values: string[] }[] = [];
  for (const v of pool) {
    for (const a of v.attributes) {
      let row = attrRows.find((r) => r.name === a.attributeName);
      if (!row) { row = { name: a.attributeName, values: [] }; attrRows.push(row); }
      if (!row.values.includes(a.valueLabel)) row.values.push(a.valueLabel);
    }
  }
  // eslint-disable-next-line react-hooks/purity -- server component, rendered once per request
  const now = Date.now();
  const prices = pool.map((v) => livePrice(v, now).price).filter((p) => p > 0);
  const lo = prices.length ? Math.min(...prices) : 0;
  const hi = prices.length ? Math.max(...prices) : 0;
  const minMoq = pool.length ? Math.min(...pool.map((v) => v.moq)) : 1;

  const specs: { label: string; value: React.ReactNode }[] = [
    ...(category ? [{ label: 'Category', value: <Link href={categoryHref} className="text-indigo no-underline hover:underline">{category.name}</Link> }] : []),
    ...attrRows.map((r) => ({ label: r.name, value: r.values.join(', ') })),
    ...(pool.length > 1 ? [{ label: 'Options', value: `${pool.length} variants` }] : []),
    ...(hi > lo ? [{ label: 'Price range', value: `${formatInr(lo)} – ${formatInr(hi)} per piece` }] : []),
    { label: 'Minimum order', value: `${minMoq} ${minMoq === 1 ? 'piece' : 'pieces'}` },
    ...(pool.length === 1 && pool[0].sku ? [{ label: 'SKU', value: pool[0].sku }] : []),
    ...(product.hsn ? [{ label: 'HSN code', value: product.hsn }] : []),
    ...(typeof product.gstRate === 'number' ? [{ label: 'GST', value: `${product.gstRate}%` }] : []),
  ];

  const more = [
    ['Details', product.details],
    ['Materials', product.materials],
    ['Shipping & delivery', product.shipping],
  ].filter(([, body]) => body?.trim()) as [string, string][];

  return (
    // overflow-x-clip (not hidden) keeps the sticky columns working.
    <main className="font-display relative min-h-screen w-full overflow-x-clip bg-white text-ink selection:bg-[rgba(23,155,142,0.22)]">
      {/* Fixed page ground behind the site header (rendered outside <main>), as on /products.
          Without it the header strip shows the body colour, which is black in OS dark mode. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[-1] bg-white" />
      <TrackView slug={slug} />

      <div className="mx-auto max-w-[1320px] px-4 pb-16 sm:px-6 lg:px-10">
        {/* Hero: gallery left (sticky on desktop), buying column right */}
        <section className="grid gap-6 pt-0 sm:pt-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-12 lg:pt-8 xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <ProductGallery images={images} name={product.name} slug={product.slug} />
          </div>

          <div className="flex min-w-0 flex-col">
            {/* Head, after lululemon / Faire on Mobbin: the breadcrumb sits in the buying
                column above the title, the badge is a small label, the heart sits beside the name. */}
            <nav aria-label="Breadcrumb" className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-slate">
              <Link href="/products" className="text-slate underline decoration-[#cfd1e6] underline-offset-4 hover:text-ink">Products</Link>
              {category && (
                <>
                  <span aria-hidden="true" className="text-[#b4b6cc]">/</span>
                  <Link href={categoryHref} className="text-slate underline decoration-[#cfd1e6] underline-offset-4 hover:text-ink">{category.name}</Link>
                </>
              )}
            </nav>
            {product.badge && (
              <span className="mt-4 text-[13px] font-bold text-[#0f7c72]">{product.badge.label}</span>
            )}
            <div className={`flex items-start justify-between gap-4 ${product.badge ? 'mt-1' : 'mt-4'}`}>
              <h1 className="m-0 text-[26px] font-bold leading-[1.18] tracking-[-.02em] text-ink sm:text-[30px]">
                {product.name}
              </h1>
              {/* ring, not border: WishlistButton's base classes set border-0. */}
              <WishlistButton productId={product._id} className="mt-0.5 h-11 w-11 shrink-0 ring-1 ring-inset ring-[#dcdeee] hover:ring-ink" />
            </div>

            <div className="mt-6">
              <AddToCart variants={variants} quoteHref="/quotation" stickyBar productName={product.name} image={images[0]} />
            </div>

            <ul className="m-0 mt-8 flex list-none flex-col gap-4 p-0">
              {BENEFITS.map((b) => (
                <li key={b.t} className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-px shrink-0 text-[#0f7c72]">
                    <path d={b.path} />
                  </svg>
                  <span className="text-[14px] leading-snug text-slate">
                    <span className="font-semibold text-ink">{b.t}</span> · {b.d}
                  </span>
                </li>
              ))}
            </ul>

            {product.description && (
              <p className="m-0 mt-8 whitespace-pre-line text-[15px] leading-[1.7] text-slate">{product.description}</p>
            )}

            <div className="mt-6 border-t border-[#eceef6]">
              <Section title="Specifications" open>
                <dl className="m-0">
                  {specs.map((s) => (
                    <div key={s.label} className="grid grid-cols-[minmax(0,130px)_minmax(0,1fr)] gap-4 py-2 text-[14px]">
                      <dt className="text-slate">{s.label}</dt>
                      <dd className="m-0 font-medium text-ink">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </Section>
              {more.map(([title, body]) => (
                <Section key={title} title={title}>
                  <p className="m-0 whitespace-pre-line text-[14px] leading-[1.7] text-slate">{body}</p>
                </Section>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-[#eceef6] pt-12 lg:mt-24">
          <Reviews slug={slug} />
        </section>

        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-16 lg:mt-20">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <h2 id="related-heading" className="m-0 text-[24px] font-extrabold tracking-[-.02em] text-ink">You may also like</h2>
              {category && (
                <Link href={categoryHref} className="text-[14px] font-semibold text-indigo no-underline hover:underline">
                  More in {category.name} →
                </Link>
              )}
            </div>
            <div className="-mx-4 grid auto-cols-[minmax(160px,1fr)] grid-flow-col gap-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:auto-cols-[minmax(200px,1fr)] sm:gap-6 sm:px-0 [&::-webkit-scrollbar]:hidden">
              {related.map((p) => <CatalogCard key={p._id} product={p} layout="shelf" />)}
            </div>
          </section>
        )}
      </div>

      {/* Bottom padding clears the pinned buy bar, which is showing once the footer is reached. */}
      <div className="relative z-[1] bg-[#23254f] pb-[80px]"><DcFooter /></div>
    </main>
  );
}
