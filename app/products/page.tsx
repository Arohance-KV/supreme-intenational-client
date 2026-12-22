import { Suspense } from 'react';
import Link from 'next/link';
import {
  DISPLAY_PARAMS,
  formatInr,
  getAttributes,
  getBestsellers,
  getCategories,
  getPriceRange,
  getProducts,
  type Attribute,
  type Category,
  type Pagination,
  type Product,
} from '@/lib/catalog';
import DcFooter from '@/components/DcFooter';
import CatalogCard from '@/components/catalog/CatalogCard';
import CatalogFilters from '@/components/catalog/CatalogFilters';
import CatalogResults from '@/components/catalog/CatalogResults';
import CatalogSearch from '@/components/catalog/CatalogSearch';
import CategoryPills from '@/components/catalog/CategoryPills';
import CategoryTiles from '@/components/catalog/CategoryTiles';
import GenerateCatalogueButton from '@/components/catalog/GenerateCatalogueButton';
import { MobileSortFilterBar, SortSelect } from '@/components/catalog/SortControls';
import { BUDGETS, CloseIcon } from '@/components/catalog/visuals';

// Two states, from the products-page design:
//   browse  (no filters in the URL): category tiles, budget chips, product shelves
//   results (any filter, search, sort or ?all=1): category pills, filter sidebar, grid/list
// `view` and `all` are display-only params and never reach the API.

const PAGE_SIZE = '20';
const SHELF_SIZE = 6;
// Bestsellers + this many category shelves (largest categories first) on the browse view.
const CATEGORY_SHELVES = 7;
const CORE_KEYS = new Set(['category', 'sort', 'page', 'limit', 'minPrice', 'maxPrice', 'search', ...DISPLAY_PARAMS]);

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

type CategoryWithCount = Category & { count?: number };

const EMPTY = { products: [] as Product[], pagination: { total: 0, page: 1, limit: 20, pages: 0 } as Pagination };

// Product count per category for the tiles and the filter list: the categories endpoint
// carries it as productCount. An API without the field falls back to one limit=1 listing
// call per category (catalogFetch caches them for 60 s).
async function withCounts(categories: Category[]): Promise<CategoryWithCount[]> {
  if (categories.every((c) => typeof c.productCount === 'number')) {
    return categories.map((c) => ({ ...c, count: c.productCount }));
  }
  const counts = await Promise.all(
    categories.map((c) =>
      getProducts(`?category=${encodeURIComponent(c.slug)}&limit=1`)
        .then((r) => r.pagination.total)
        .catch(() => undefined),
    ),
  );
  return categories.map((c, i) => ({ ...c, count: counts[i] }));
}

function priceLabel(min?: number, max?: number) {
  const span = BUDGETS.findIndex((b) => (b.min ?? undefined) === min);
  const end = BUDGETS.findIndex((b) => (b.max ?? undefined) === max);
  if (span !== -1 && end !== -1 && span === end) return BUDGETS[span].label;
  if (min !== undefined && max !== undefined) return `${formatInr(min)} – ${formatInr(max)}`;
  if (max !== undefined) return `Under ${formatInr(max)}`;
  return `${formatInr(min ?? 0)} +`;
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const url = new URLSearchParams();
  for (const [key, value] of Object.entries(sp)) {
    if (Array.isArray(value)) value.forEach((v) => url.append(key, v));
    else if (typeof value === 'string') url.append(key, value);
  }

  const isBrowse = [...url.keys()].every((k) => k === 'view');
  const categories = await withCounts(await getCategories().catch(() => [] as Category[]));
  // A category with no live products only leads to an empty page, so it's left out of the
  // tiles, pills, filter list and search scope. An unknown count (fetch failed) stays.
  const stocked = categories.filter((c) => c.count !== 0);

  return (
    <main className="font-display relative min-h-screen w-full overflow-x-hidden bg-[#f3f4f9] text-ink selection:bg-[rgba(23,155,142,0.22)]">
      {/* Fixed page ground, as on the home page: it also sits behind the sticky site
          header (rendered outside <main>), so the nav blends in instead of showing white. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-[#f3f4f9]" />
      {isBrowse ? <BrowseView categories={stocked} /> : <ResultsView url={url} categories={categories} />}
      {/* pb clears the fixed mobile Sort/Filter bar on the results view */}
      <div className={`relative z-[1] bg-[#23254f] ${isBrowse ? '' : 'pb-14 lg:pb-0'}`}><DcFooter /></div>
    </main>
  );
}

// ─────────────────────────────── Browse ───────────────────────────────

async function BrowseView({ categories }: { categories: CategoryWithCount[] }) {
  const shelfCats = categories
    .filter((c) => (c.count ?? 0) > 0)
    .sort((a, b) => (b.count ?? 0) - (a.count ?? 0))
    .slice(0, CATEGORY_SHELVES);

  const [all, bestsellers, ...catShelves] = await Promise.all([
    getProducts('?limit=1').catch(() => EMPTY),
    getBestsellers().catch(() => [] as Product[]),
    ...shelfCats.map((c) => getProducts(`?category=${encodeURIComponent(c.slug)}&limit=${SHELF_SIZE}`).catch(() => EMPTY)),
  ]);
  const total = all.pagination.total;

  // Bestsellers has no listing of its own to link to, so its shelf has no "See all".
  const shelves: { title: string; sub: string; cta: string; href: string | null; items: Product[] }[] = [
    { title: 'Bestsellers', sub: 'Most popular across the catalogue', cta: '', href: null, items: bestsellers.slice(0, SHELF_SIZE) },
    ...shelfCats.map((c, i) => ({
      title: c.name,
      sub: `${(c.count ?? 0).toLocaleString('en-IN')} products`,
      cta: `See all ${(c.count ?? 0).toLocaleString('en-IN')} →`,
      href: `/products?category=${encodeURIComponent(c.slug)}`,
      items: catShelves[i].products,
    })),
  ].filter((s) => s.items.length > 0);

  return (
    <div className="relative z-[1] mx-auto flex max-w-[1440px] flex-col gap-5 px-4 pb-10 pt-5 sm:px-6 lg:px-8 lg:pt-[22px]">
      <section className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-end lg:gap-x-7 lg:gap-y-5">
        <div className="lg:flex-none">
          <div className="font-jbmono mb-1.5 text-[11px] uppercase tracking-[.22em] text-[#0f7c72]">Catalogue</div>
          <h1 className="m-0 text-[26px] font-extrabold leading-[1.1] tracking-[-.02em] sm:text-[32px]">Products</h1>
          {total > 0 && (
            <p className="mb-0 mt-1.5 text-sm text-slate">
              {total.toLocaleString('en-IN')} products across {categories.length} categories
            </p>
          )}
        </div>
        <div className="flex min-w-0 gap-2 sm:gap-3 lg:flex-[1_1_560px] lg:gap-7">
          <CatalogSearch categories={categories.map(({ name, slug }) => ({ name, slug }))} placeholder="Search bottles, backpacks, gift sets, materials…" />
          <GenerateCatalogueButton />
        </div>
      </section>

      {categories.length > 0 && <CategoryTiles categories={categories.map(({ name, slug, count }) => ({ name, slug, count }))} />}

      <section aria-label="Budget per piece" className="flex flex-wrap items-center gap-2">
        <span className="mr-1.5 w-full text-[13px] font-bold sm:w-auto">Budget per piece</span>
        {BUDGETS.map((b) => {
          const p = new URLSearchParams();
          if (b.min) p.set('minPrice', String(b.min));
          if (b.max) p.set('maxPrice', String(b.max));
          return (
            <Link
              key={b.label}
              href={`/products?${p}`}
              className="rounded-full border border-[#dcdeee] bg-white px-4 py-[9px] text-[13px] font-semibold text-ink no-underline transition-colors hover:border-indigo hover:text-indigo"
            >
              {b.label}
            </Link>
          );
        })}
      </section>

      {shelves.map((s, i) => (
        <section key={s.title} aria-labelledby={`shelf-${i}`} className="rounded-[18px] border border-line bg-white p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
            <h2 id={`shelf-${i}`} className="m-0 text-[19px] font-extrabold tracking-[-.01em]">{s.title}</h2>
            <span className="text-[13px] text-slate">{s.sub}</span>
            {s.href && <Link href={s.href} className="ml-auto text-[13px] font-bold text-indigo no-underline hover:text-[#0f7c72]">{s.cta}</Link>}
          </div>
          <div className="grid auto-cols-[minmax(150px,1fr)] grid-flow-col gap-3.5 overflow-x-auto [scrollbar-width:none] sm:auto-cols-[minmax(176px,1fr)] sm:gap-[18px] [&::-webkit-scrollbar]:hidden">
            {s.items.map((p) => <CatalogCard key={p._id} product={p} layout="shelf" />)}
          </div>
        </section>
      ))}

      <div className="flex justify-center pt-1">
        <Link
          href="/products?all=1"
          className="inline-flex items-center gap-2 rounded-[14px] border-[1.5px] border-indigo bg-white px-[26px] py-3.5 text-sm font-bold text-indigo no-underline transition-colors hover:bg-indigo hover:text-white"
        >
          Browse all {total > 0 ? total.toLocaleString('en-IN') + ' ' : ''}products →
        </Link>
      </div>
    </div>
  );
}

// ─────────────────────────────── Results ───────────────────────────────

async function ResultsView({ url, categories }: { url: URLSearchParams; categories: CategoryWithCount[] }) {
  const selected = url.getAll('category');
  const search = url.get('search') ?? '';
  const minPrice = url.get('minPrice') ? Number(url.get('minPrice')) : undefined;
  const maxPrice = url.get('maxPrice') ? Number(url.get('maxPrice')) : undefined;
  const layout = url.get('view') === 'list' ? 'list' : 'grid';

  const api = new URLSearchParams(url);
  DISPLAY_PARAMS.forEach((k) => api.delete(k));
  api.delete('page');
  if (!api.has('limit')) api.set('limit', PAGE_SIZE);
  const qs = api.toString();

  const [result, attributes, bounds] = await Promise.all([
    getProducts('?' + qs).catch(() => EMPTY),
    getAttributes(selected.length === 1 ? selected[0] : undefined).catch(() => [] as Attribute[]),
    getPriceRange().catch(() => null),
  ]);
  const activeAttrs = attributes.filter((a) => a.values.some((v) => v.isActive));
  const { products, pagination } = result;
  const nameOf = new Map(categories.map((c) => [c.slug, c.name]));
  // Empty categories are hidden from the pickers, except one that's selected right now.
  const shown = categories.filter((c) => c.count !== 0 || selected.includes(c.slug));

  // URL helpers. A link that would leave no filters keeps ?all=1, so it stays on results.
  const toHref = (p: URLSearchParams) => {
    p.delete('page');
    if ([...p.keys()].some((k) => !DISPLAY_PARAMS.has(k))) p.delete('all');
    else p.set('all', '1');
    return '/products?' + p.toString();
  };
  const without = (key: string, value?: string) => {
    const p = new URLSearchParams(url);
    if (value === undefined) p.delete(key);
    else {
      const rest = p.getAll(key).filter((v) => v !== value);
      p.delete(key);
      rest.forEach((v) => p.append(key, v));
    }
    return p;
  };
  // Category switch keeps search, price, sort and view; attribute filters are category-scoped.
  const categoryHref = (slug: string | null) => {
    const p = new URLSearchParams();
    for (const [k, v] of url) if (CORE_KEYS.has(k) && k !== 'category' && k !== 'all') p.append(k, v);
    if (slug) p.set('category', slug);
    return toHref(p);
  };
  const viewHref = (v: 'grid' | 'list') => {
    const p = new URLSearchParams(url);
    if (v === 'list') p.set('view', 'list'); else p.delete('view');
    p.delete('page');
    return '/products?' + p.toString();
  };

  // Applied-filter chips, each linking to the URL without it.
  const chips: { label: string; href: string }[] = [];
  for (const slug of selected) chips.push({ label: nameOf.get(slug) ?? slug, href: toHref(without('category', slug)) });
  if (search) chips.push({ label: `“${search}”`, href: toHref(without('search')) });
  if (minPrice !== undefined || maxPrice !== undefined) {
    const p = without('minPrice');
    p.delete('maxPrice');
    chips.push({ label: priceLabel(minPrice, maxPrice), href: toHref(p) });
  }
  for (const key of new Set(url.keys())) {
    if (CORE_KEYS.has(key)) continue;
    const attr = attributes.find((a) => a.slug === key);
    for (const v of url.getAll(key)) {
      const label = attr?.values.find((x) => x.slug === v)?.label ?? v.replace(/-/g, ' ');
      chips.push({ label, href: toHref(without(key, v)) });
    }
  }
  const view = url.get('view');
  const clearHref = '/products?all=1' + (view ? `&view=${view}` : '');

  const title =
    selected.length === 1 ? nameOf.get(selected[0]) ?? 'Products'
    : selected.length === 2 ? selected.map((s) => nameOf.get(s) ?? s).join(' & ')
    : selected.length > 2 ? `${selected.length} categories`
    : search ? `Results for “${search}”`
    : 'All products';
  const scopeLabel = selected.length === 1 ? nameOf.get(selected[0]) : undefined;
  const filterData = { categories: shown.map(({ name, slug, count }) => ({ name, slug, count })), attributes: activeAttrs, bounds };

  return (
    <>
      <div className="relative z-[1] mx-auto flex max-w-[1440px] flex-col gap-3.5 px-4 pb-10 pt-4 sm:px-6 lg:gap-4 lg:px-8 lg:pt-[18px]">
        <nav aria-label="Breadcrumb" className="hidden gap-2 text-[12.5px] text-slate sm:flex">
          <Link href="/" className="text-slate no-underline hover:text-indigo">Home</Link>
          <span aria-hidden="true">›</span>
          <Link href="/products" className="text-slate no-underline hover:text-indigo">Products</Link>
          <span aria-hidden="true">›</span>
          <span className="font-semibold text-ink" aria-current="page">{title}</span>
        </nav>

        <section className="flex flex-col gap-3.5 lg:flex-row lg:flex-wrap lg:items-end lg:gap-x-7 lg:gap-y-4">
          <div className="flex items-baseline justify-between gap-3 lg:block lg:flex-none">
            <h1 className="m-0 text-[22px] font-extrabold leading-[1.1] tracking-[-.02em] lg:text-[30px]">{title}</h1>
            <p className="m-0 shrink-0 text-[13px] text-slate lg:mt-1.5 lg:text-sm">
              {pagination.total.toLocaleString('en-IN')} product{pagination.total !== 1 ? 's' : ''}
              {chips.length > 0 && <span className="hidden lg:inline"> · {chips.length} filter{chips.length !== 1 ? 's' : ''} applied</span>}
            </p>
          </div>
          <div className="order-first flex min-w-0 gap-2 sm:gap-3 lg:order-none lg:flex-[1_1_520px] lg:gap-7">
            <CatalogSearch categories={filterData.categories} placeholder={scopeLabel ? `Search within ${scopeLabel}…` : 'Search bottles, backpacks, gift sets, materials…'} />
            <GenerateCatalogueButton />
          </div>
        </section>

        {shown.length > 0 && <CategoryPills categories={shown} active={selected} hrefFor={categoryHref} />}

        <div className="flex items-start gap-6">
          <aside aria-label="Filters" className="hidden w-[288px] shrink-0 lg:block">
            <Suspense fallback={<div className="h-96 animate-pulse rounded-[18px] bg-white" />}>
              <CatalogFilters {...filterData} />
            </Suspense>
          </aside>

          <section aria-label="Results" className="flex min-w-0 flex-1 flex-col gap-4">
            <div className={`${chips.length ? 'flex' : 'hidden lg:flex'} items-center gap-2.5`}>
              <div className="-mx-4 flex min-w-0 flex-1 items-center gap-2 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
                {chips.map((c) => (
                  <Link
                    key={c.href + c.label}
                    href={c.href}
                    aria-label={`Remove filter ${c.label}`}
                    className="inline-flex h-[34px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#e8e9f6] pl-3.5 pr-2.5 text-[12.5px] font-semibold text-indigo no-underline transition-colors hover:bg-[#dcdef2]"
                  >
                    {c.label}
                    <CloseIcon />
                  </Link>
                ))}
                {chips.length > 0 && (
                  <Link href={clearHref} className="hidden px-1 py-[7px] text-[12.5px] font-bold text-[#0f7c72] no-underline hover:text-indigo lg:inline">
                    Clear all
                  </Link>
                )}
              </div>
              <div className="ml-auto hidden shrink-0 items-center gap-2.5 lg:flex">
                <SortSelect />
                <div role="group" aria-label="View" className="flex rounded-xl bg-[#e8e9f3] p-[3px]">
                  {(['grid', 'list'] as const).map((v) => (
                    <Link
                      key={v}
                      href={viewHref(v)}
                      aria-label={v === 'grid' ? 'Grid view' : 'List view'}
                      aria-current={layout === v ? 'true' : undefined}
                      scroll={false}
                      className={`flex h-[34px] w-[38px] items-center justify-center rounded-[9px] ${layout === v ? 'bg-white text-indigo shadow-[0_1px_3px_rgba(34,36,90,.12)]' : 'text-slate hover:text-indigo'}`}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <path d={v === 'grid' ? 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z' : 'M4 6h3 M10 6h10 M4 12h3 M10 12h10 M4 18h3 M10 18h10'} />
                      </svg>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {products.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-[18px] border border-dashed border-[#dcdeee] bg-white px-6 py-16 text-center">
                <p className="m-0 text-lg font-bold text-ink">No products match</p>
                <p className="mb-0 mt-1 text-sm text-slate">Try removing a filter or searching for something broader.</p>
                {chips.length > 0 && (
                  <Link href={clearHref} className="mt-5 rounded-[13px] border-[1.5px] border-indigo px-5 py-2.5 text-sm font-bold text-indigo no-underline hover:bg-indigo hover:text-white">
                    Clear all filters
                  </Link>
                )}
              </div>
            ) : (
              <CatalogResults key={qs} products={products} pagination={pagination} qs={qs} layout={layout} />
            )}
          </section>
        </div>
      </div>

      <MobileSortFilterBar filterCount={chips.length} {...filterData} />
    </>
  );
}
