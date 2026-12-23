'use client';
import { use, useEffect, useState } from 'react';
import Image from 'next/image';
import { useEmployeeProduct, useEmployeeRelated } from '@/lib/employee/catalog';
import { apiFetch, ApiError } from '@/lib/api';
import AddToCart from '@/components/AddToCart';
import ProductCard from '@/components/ProductCard';
import { EMPLOYEE_CART } from '@/components/AddToCartMini';
import { glass, eyebrow, pageWrap } from '@/components/employee/ui';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function EmployeeProductPage({ params }: PageProps) {
  const { slug } = use(params);

  const { data, isLoading, error, refetch } = useEmployeeProduct(slug);
  const { data: relatedData } = useEmployeeRelated(slug);
  const [activeImage, setActiveImage] = useState(0);

  // Fire-and-forget view tracking
  useEffect(() => {
    if (!slug) return;
    apiFetch(`/employee/catalog/products/${slug}/view`, {
      method: 'POST',
      tokenKey: 'employeeToken',
    }).catch(() => {
      // best-effort, ignore errors
    });
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#eef0f8] flex items-center justify-center">
        <p className="text-slate text-sm">Loading product…</p>
      </div>
    );
  }

  if (!data && error && !(error instanceof ApiError && error.status === 404)) {
    return (
      <div className="min-h-screen bg-[#eef0f8] flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-semibold text-ink">We couldn&apos;t load this product</p>
          <p className="text-sm text-slate mt-1">Please check your connection and try again.</p>
          <button type="button" onClick={() => refetch()} className="mt-4 cursor-pointer rounded-full border-0 bg-indigo px-6 py-3 text-sm font-bold text-white">Try again</button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-[#eef0f8] flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-semibold text-ink">Product not found</p>
          <p className="text-sm text-slate mt-1">
            This product may not be available to you.
          </p>
        </div>
      </div>
    );
  }

  const { product, variants } = data;
  const imageCount = product.images.length;
  const safeIndex = activeImage < imageCount ? activeImage : 0;
  const mainImage = product.images[safeIndex] ?? null;
  const moveImage = (dir: 1 | -1) => setActiveImage((i) => (i + dir + imageCount) % imageCount);
  const related = relatedData ?? [];

  return (
    <div className="min-h-screen bg-[#eef0f8]">
      <div className={pageWrap}>
        {/* Product Hero */}
        <div className="flex flex-col gap-5 lg:flex-row lg:gap-8">
          {/* Image Gallery */}
          <div className={`w-full lg:w-1/2 shrink-0 ${glass} rounded-[22px] p-3.5`}>
            {mainImage ? (
              <div className="relative aspect-square w-full overflow-hidden rounded-[14px] bg-[#eef0f8]">
                <Image
                  key={mainImage}
                  src={mainImage}
                  alt={product.name}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                {imageCount > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => moveImage(-1)}
                      aria-label="Previous image"
                      className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/85 text-lg text-ink shadow-[0_6px_18px_rgba(34,36,90,.18)] backdrop-blur-sm transition hover:bg-white"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={() => moveImage(1)}
                      aria-label="Next image"
                      className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/85 text-lg text-ink shadow-[0_6px_18px_rgba(34,36,90,.18)] backdrop-blur-sm transition hover:bg-white"
                    >
                      ›
                    </button>
                    <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {safeIndex + 1} / {imageCount}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex aspect-square w-full items-center justify-center rounded-[14px] bg-[#eef0f8] text-muted">
                No image
              </div>
            )}
            {imageCount > 1 && (
              <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1 sm:mt-3">
                {product.images.map((img, i) => (
                  <button
                    type="button"
                    key={`${img}-${i}`}
                    onClick={() => setActiveImage(i)}
                    aria-label={`View image ${i + 1}`}
                    aria-current={safeIndex === i}
                    className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border bg-[#eef0f8] transition ${
                      safeIndex === i ? 'border-accent ring-2 ring-accent/50' : 'border-line hover:border-accent/50'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} image ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className={`flex flex-col gap-4 flex-1 ${glass} rounded-[20px] p-4 sm:gap-5 sm:p-6`}>
            {product.category && <span className={`w-fit ${eyebrow}`}>{product.category}</span>}

            {product.badge && (
              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-medium text-white ${
                  product.badge.variant === 'primary' ? 'bg-indigo' : 'bg-accent'
                }`}
              >
                {product.badge.label}
              </span>
            )}

            <h1 className="text-2xl font-extrabold tracking-[-.02em] text-ink sm:text-3xl">
              {product.name}
            </h1>

            {/* Add to Cart: employee-isolated */}
            <AddToCart
              variants={variants}
              tokenKey="employeeToken"
              cartQueryKey={['employee', 'cart']}
              cartPath="/employee/cart"
              enforceMoq={false}
            />
          </div>
        </div>

        {/* Description */}
        {product.description && (
          <div className={`mt-8 ${glass} rounded-[20px] p-5 sm:p-6`}>
            <h2 className="mb-2 text-lg font-bold text-ink">Description</h2>
            <p className="text-sm text-slate leading-[1.6]">{product.description}</p>
          </div>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-6 text-xl font-bold text-ink">Related Products</h2>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p._id} product={p} hrefBase="/employee/products" cartTarget={EMPLOYEE_CART} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
