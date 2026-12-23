'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch, ApiError } from '@/lib/api';
import { livePrice, type ProductVariant } from '@/lib/catalog';

// Preset quantities offered in the dropdown (those at or above the MOQ are used).
const QTY_STEPS = [1, 5, 10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000];

interface AddToCartProps {
  variants: ProductVariant[];
  tokenKey?: string;
  cartQueryKey?: readonly unknown[];
  // Portal-scoped cart mount. Employees must post to /employee/cart so the server reads
  // their sov_emp_token instead of a storefront sov_token in the same browser.
  cartPath?: string;
  // Employees buy for internal use and are not bound by MOQ; pass false to allow any qty >= 1.
  enforceMoq?: boolean;
  // Storefront only: shows a "Request quotation" button under Add to cart.
  quoteHref?: string;
  // Storefront only: a bar pinned to the screen bottom (price + Add to cart) whenever
  // the main buttons are scrolled out of view. Off in the employee portal, whose own
  // tab bar owns the screen bottom.
  stickyBar?: boolean;
  // Shown in the buy bar on desktop next to the selected options.
  productName?: string;
  image?: string;
}

export default function AddToCart({
  variants,
  tokenKey = 'token',
  cartQueryKey = ['cart'],
  cartPath = '/cart',
  enforceMoq = true,
  quoteHref,
  stickyBar = false,
  productName,
  image,
}: AddToCartProps) {
  const activeVariants = variants.filter((v) => v.isActive);
  const firstActive = activeVariants[0] ?? variants[0];

  const minQty = (v: ProductVariant | undefined) => (enforceMoq ? v?.moq ?? 1 : 1);

  // Distinct attributes (first-seen order), each with its distinct values, drives the chips.
  const groups: { slug: string; name: string; values: { slug: string; label: string }[] }[] = [];
  for (const v of variants) {
    for (const a of v.attributes) {
      let g = groups.find((x) => x.slug === a.attributeSlug);
      if (!g) { g = { slug: a.attributeSlug, name: a.attributeName, values: [] }; groups.push(g); }
      if (!g.values.some((x) => x.slug === a.valueSlug)) g.values.push({ slug: a.valueSlug, label: a.valueLabel });
    }
  }
  // ponytail: multi-variant products always carry attributes here, so chips cover them.
  const hasAttributes = groups.length > 0;

  const variantFor = (sel: Record<string, string>): ProductVariant | undefined =>
    variants.find(
      (v) =>
        v.attributes.length === Object.keys(sel).length &&
        v.attributes.every((a) => sel[a.attributeSlug] === a.valueSlug),
    );

  const [selection, setSelection] = useState<Record<string, string>>(() => {
    const sel: Record<string, string> = {};
    for (const a of firstActive?.attributes ?? []) sel[a.attributeSlug] = a.valueSlug;
    return sel;
  });

  const selected = variantFor(selection) ?? firstActive;
  const [qty, setQty] = useState<number>(minQty(firstActive));
  // Quantity is picked from a dropdown of preset amounts with their totals (Faire's
  // wholesale pattern); "Custom quantity…" swaps in a free-entry field. `draft` is the
  // field's raw text, so typing "3" on the way to "300" isn't snapped up to the MOQ.
  const [custom, setCustom] = useState(false);
  const [draft, setDraft] = useState('');
  const customRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  // Reset qty to the min when the resolved variant changes, derived during render
  // (the React-recommended alternative to a setState-in-effect).
  const [prevId, setPrevId] = useState(selected?._id ?? '');
  if ((selected?._id ?? '') !== prevId) {
    setPrevId(selected?._id ?? '');
    setQty(minQty(selected));
    setCustom(false);
  }

  // A value is selectable if some active variant has it alongside the other current picks.
  const isValueAvailable = (groupSlug: string, valueSlug: string) =>
    variants.some(
      (v) =>
        v.isActive &&
        v.attributes.some((a) => a.attributeSlug === groupSlug && a.valueSlug === valueSlug) &&
        Object.entries(selection).every(
          ([s, val]) => s === groupSlug || v.attributes.some((a) => a.attributeSlug === s && a.valueSlug === val),
        ),
    );

  // Pick a value, then snap the whole selection to the active variant that best preserves
  // the other picks, guarantees the combo always resolves to a real, active variant.
  const selectValue = (groupSlug: string, valueSlug: string) => {
    const candidates = variants.filter(
      (v) => v.isActive && v.attributes.some((a) => a.attributeSlug === groupSlug && a.valueSlug === valueSlug),
    );
    let best = candidates[0];
    let bestScore = -1;
    for (const v of candidates) {
      const score = Object.entries(selection).filter(
        ([s, val]) => s !== groupSlug && v.attributes.some((a) => a.attributeSlug === s && a.valueSlug === val),
      ).length;
      if (score > bestScore) { bestScore = score; best = v; }
    }
    const next: Record<string, string> = { [groupSlug]: valueSlug };
    if (best) for (const a of best.attributes) next[a.attributeSlug] = a.valueSlug;
    setSelection(next);
  };

  const mutation = useMutation({
    mutationFn: () =>
      apiFetch(`${cartPath}/items`, {
        method: 'POST',
        body: { variantId: selected._id, qty },
        tokenKey,
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: cartQueryKey }),
  });

  // Re-price the moment a flash sale ends, for a page left open or served from cache.
  const [now, setNow] = useState(() => Date.now());
  const nextEnd = Math.min(...variants.map((v) => Date.parse(v.flashSaleEndsAt ?? '')).filter((t) => t > now));
  useEffect(() => {
    if (!Number.isFinite(nextEnd)) return;
    // setTimeout can't hold more than ~24 days; a longer wait just re-checks early.
    const timer = setTimeout(() => setNow(Date.now()), Math.min(Math.max(0, nextEnd - Date.now()), 2 ** 31 - 1));
    return () => clearTimeout(timer);
  }, [nextEnd, now]);

  // The buy bar shows while the real buttons are off screen (above or below).
  const actionsRef = useRef<HTMLDivElement>(null);
  const [actionsInView, setActionsInView] = useState(true);
  useEffect(() => {
    const el = actionsRef.current;
    if (!stickyBar || !el) return;
    const io = new IntersectionObserver(([entry]) => setActionsInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [stickyBar]);

  // Picking "Custom quantity…" puts the cursor straight into the new field.
  useEffect(() => {
    if (custom) customRef.current?.focus();
  }, [custom]);

  if (!selected) {
    return <p className="text-sm text-muted">No variants available.</p>;
  }

  const floor = enforceMoq ? selected.moq : 1;
  const { price: effectivePrice, compareAt } = livePrice(selected, now);
  const hasDiscount = compareAt > effectivePrice;
  const savingsPct = hasDiscount ? Math.round(((compareAt - effectivePrice) / compareAt) * 100) : 0;
  const orderTotal = effectivePrice * (Number.isFinite(qty) ? qty : floor);

  // Stock is unlimited: only the MOQ floor bounds the quantity. The custom field commits
  // any whole number at or above the floor as it's typed; leaving it below snaps to the floor.
  const draftQty = Math.floor(Number(draft));
  const draftTooLow = custom && draft !== '' && !(draftQty >= floor);
  const onCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDraft(e.target.value);
    const n = Math.floor(Number(e.target.value));
    if (Number.isFinite(n) && n >= floor) setQty(n);
  };
  const onCustomBlur = () => {
    if (!(draftQty >= floor)) {
      setQty(floor);
      setDraft(String(floor));
    }
  };

  const showChips = variants.length > 1 && hasAttributes;
  const inr = (n: number) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  const pieces = (n: number) => `${n.toLocaleString('en-IN')} ${n === 1 ? 'piece' : 'pieces'}`;
  const shownQty = Number.isFinite(qty) ? qty : floor;
  const total = inr(orderTotal);
  const summary = selected.attributes.map((a) => a.valueLabel).join(' · ');
  const showBar = stickyBar && !actionsInView;

  const addBtn =
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-indigo font-bold text-white transition-colors hover:bg-[#3a3c98] disabled:cursor-not-allowed disabled:opacity-60';
  // The order total rides in the button label ("Add to cart · ₹17,988"), so the
  // amount for a bulk quantity is visible right where the decision is made.
  const addLabel = mutation.isPending ? 'Adding…' : `Add to cart · ${total}`;

  // Preset amounts from the MOQ up (at most 10), each listed with its order total.
  // A custom amount that isn't a preset joins the list, so the dropdown can show it.
  const qtyOptions = [floor, ...QTY_STEPS.filter((n) => n > floor)].slice(0, 10);
  if (Number.isFinite(qty) && !qtyOptions.includes(qty)) {
    qtyOptions.push(qty);
    qtyOptions.sort((a, b) => a - b);
  }
  const optionLabel = (n: number) => `${pieces(n)} (${inr(effectivePrice * n)})`;

  // Rendered twice (inline and in the buy bar): only the inline one owns the label's id,
  // and only it offers "Custom quantity…".
  const qtySelect = (opts: { id?: string; withCustom: boolean; className: string }) => (
    <div className={`relative ${opts.className}`}>
      <select
        id={opts.id}
        aria-label={opts.id ? undefined : 'Quantity'}
        value={String(shownQty)}
        onChange={(e) => {
          if (e.target.value === 'custom') {
            setDraft(String(shownQty));
            setCustom(true);
          } else {
            setQty(Number(e.target.value));
          }
        }}
        className="h-full w-full cursor-pointer appearance-none rounded-full border border-[#dcdeee] bg-white pl-5 pr-11 text-[15px] font-semibold text-ink outline-none transition-colors hover:border-[#9c9ec4] focus:border-indigo"
      >
        {qtyOptions.map((n) => (
          <option key={n} value={n}>{optionLabel(n)}</option>
        ))}
        {opts.withCustom && <option value="custom">Custom quantity…</option>}
      </select>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-slate">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );

  return (
    <div className="font-display flex flex-col gap-7">
      {/* Price */}
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="text-[26px] font-extrabold leading-none tracking-[-.02em] text-ink">{inr(effectivePrice)}</span>
          {hasDiscount && <span className="text-[16px] text-[#8a8ca6] line-through">{inr(compareAt)}</span>}
          {hasDiscount && (
            <span className="rounded-full bg-[#e3f3f0] px-2.5 py-1 text-[12px] font-bold text-[#0f7c72]">{savingsPct}% off</span>
          )}
        </div>
        <p className="m-0 mt-1.5 text-[13px] text-slate">
          per piece
          {selected.sku && <span className="text-[#8a8ca6]"> · SKU {selected.sku}</span>}
        </p>
      </div>

      {/* Variant selector: one row of pills per attribute */}
      {showChips && (
        <div className="flex flex-col gap-5">
          {groups.map((g) => {
            const current = g.values.find((v) => v.slug === selection[g.slug]);
            return (
              <fieldset key={g.slug} className="m-0 min-w-0 border-0 p-0">
                <legend className="mb-2.5 p-0 text-[14px] font-semibold text-ink">
                  {g.name}
                  {current && <span className="font-normal text-slate"> · {current.label}</span>}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {g.values.map((val) => {
                    const active = selection[g.slug] === val.slug;
                    const available = isValueAvailable(g.slug, val.slug);
                    return (
                      <button
                        key={val.slug}
                        type="button"
                        onClick={() => selectValue(g.slug, val.slug)}
                        disabled={!available}
                        aria-pressed={active}
                        className={`h-11 min-w-[56px] rounded-full border px-4 text-[14px] font-semibold transition-colors ${
                          active
                            ? 'cursor-pointer border-ink bg-white text-ink shadow-[inset_0_0_0_1px_#16173a]'
                            : available
                              ? 'cursor-pointer border-[#dcdeee] bg-white text-slate hover:border-[#9c9ec4] hover:text-ink'
                              : 'cursor-not-allowed border-dashed border-[#dcdeee] bg-white text-[#a3a5bd] line-through'
                        }`}
                      >
                        {val.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            );
          })}
        </div>
      )}

      {/* Quantity, then stacked full-width actions */}
      <div ref={actionsRef} className="flex flex-col gap-3">
        {/* Label row after Faire's "Item Quantity … Case of 12": the minimum sits on the right. */}
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="atc-qty" className="text-[14px] font-semibold text-ink">Quantity</label>
          {enforceMoq && selected.moq > 1 && (
            <span className="text-[13px] text-slate">Minimum order {pieces(selected.moq)}</span>
          )}
        </div>
        {custom ? (
          <div className="flex items-center gap-2">
            <div className="relative min-w-0 flex-1">
              <input
                ref={customRef}
                id="atc-qty"
                type="number"
                inputMode="numeric"
                min={floor}
                step={1}
                value={draft}
                onChange={onCustomChange}
                onBlur={onCustomBlur}
                aria-invalid={draftTooLow || undefined}
                aria-describedby={draftTooLow ? 'atc-qty-hint' : undefined}
                className={`h-14 w-full rounded-full border bg-white pl-5 pr-20 text-[15px] font-semibold text-ink outline-none transition-colors [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none ${
                  draftTooLow ? 'border-[#c0392b]' : 'border-[#dcdeee] focus:border-indigo'
                }`}
              />
              <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[14px] text-slate">pieces</span>
            </div>
            <button
              type="button"
              onClick={() => {
                onCustomBlur();
                setCustom(false);
              }}
              className="h-14 shrink-0 cursor-pointer rounded-full border-0 bg-transparent px-4 text-[14px] font-semibold text-indigo transition-colors hover:bg-[#f1f2f8]"
            >
              Pick from list
            </button>
          </div>
        ) : (
          qtySelect({ id: 'atc-qty', withCustom: true, className: 'h-14' })
        )}
        {draftTooLow && (
          <p id="atc-qty-hint" className="m-0 text-[13px] text-[#c0392b]">Minimum order is {pieces(floor)}.</p>
        )}
        <div className="h-1" aria-hidden="true" />
        <button
          type="button"
          onClick={() => mutation.mutate()}
          disabled={mutation.isPending}
          className={`${addBtn} h-14 w-full px-6 text-[15px]`}
        >
          {addLabel}
        </button>
        {quoteHref && (
          <Link
            href={quoteHref}
            className="inline-flex h-14 items-center justify-center rounded-full border border-[#cfd1e6] bg-white px-6 text-[15px] font-bold text-ink no-underline transition-colors hover:border-ink"
          >
            Request a quotation
          </Link>
        )}

        <div aria-live="polite" className="empty:hidden">
          {mutation.isSuccess && (
            <p className="m-0 text-sm font-semibold text-[#0f7c72]">
              Added to cart. <Link href={cartPath === '/cart' ? '/cart' : '/employee/cart'} className="text-indigo underline">View cart</Link>
            </p>
          )}
          {mutation.isError && (
            <p className="m-0 text-sm font-semibold text-[#c0392b]">
              {mutation.error instanceof ApiError ? mutation.error.message : 'Failed to add to cart. Please try again.'}
            </p>
          )}
        </div>
      </div>

      {/* Buy bar pinned to the screen bottom while the buttons above are off screen
          (Blue Apron pattern): product + options on desktop, price + button on phones. */}
      {stickyBar && (
        <div
          inert={!showBar}
          className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 backdrop-blur-md transition-transform duration-200 ${
            showBar ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <div className="mx-auto flex max-w-[1320px] items-center gap-3 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] sm:px-6 lg:gap-5 lg:px-10 lg:py-3">
            {image && (
              <span className="relative hidden h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#f3f4f8] lg:block">
                {/* eslint-disable-next-line @next/next/no-img-element -- 48px thumb, already cached by the gallery */}
                <img src={image} alt="" className="h-full w-full object-contain p-1 mix-blend-multiply" />
              </span>
            )}
            <div className="min-w-0 flex-1">
              {productName && <div className="hidden truncate text-[15px] font-bold text-ink lg:block">{productName}</div>}
              {summary && <div className="hidden truncate text-[13px] text-slate lg:block">{summary}</div>}
              <div className="text-[17px] font-extrabold leading-tight text-ink lg:hidden">
                {inr(effectivePrice)} <span className="text-[12px] font-medium text-slate">/ piece</span>
              </div>
              <div className="truncate text-[12px] text-slate lg:hidden">{pieces(shownQty)} · {total}</div>
            </div>
            <div className="hidden lg:block">{showBar && qtySelect({ withCustom: false, className: 'h-12 w-[240px]' })}</div>
            <button
              type="button"
              onClick={() => mutation.mutate()}
              disabled={mutation.isPending}
              className={`${addBtn} h-12 shrink-0 px-6 text-[15px]`}
            >
              <span className="lg:hidden">{mutation.isPending ? 'Adding…' : 'Add to cart'}</span>
              <span className="hidden lg:inline">{addLabel}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
