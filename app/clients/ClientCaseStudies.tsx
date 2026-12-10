'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import DcPhoto from '@/components/DcPhoto';
import type { CaseStudy } from '@/lib/content';

// Success-stories grid with an industry filter. Data comes from the admin
// Case Studies CMS (passed in from the server component). Clicking a card opens
// a read-only detail modal built from the same fields.
export default function ClientCaseStudies({ items }: { items: CaseStudy[] }) {
  const industries = ['All', ...Array.from(new Set(items.map((c) => c.industry).filter(Boolean)))];
  const [active, setActive] = useState('All');
  const [open, setOpen] = useState<CaseStudy | null>(null);
  const list = active === 'All' ? items : items.filter((c) => c.industry === active);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    document.addEventListener('keydown', onKey);
    // Lock the page behind the reader so only the story scrolls.
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      {industries.length > 1 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {industries.map((n) => {
            const on = active === n;
            return (
              <button
                key={n}
                onClick={() => setActive(n)}
                className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold ${on ? 'bg-indigo text-white' : 'border border-line bg-white/70 text-slate'}`}
              >
                {n}
              </button>
            );
          })}
        </div>
      )}

      <section className="pb-14 sm:pb-[72px]">
        <h2 className="mb-6 text-[28px] font-extrabold tracking-[-.025em] text-indigo sm:mb-8 sm:text-[40px]">Success stories</h2>
        {list.length === 0 ? (
          <div className="rounded-[18px] border border-dashed border-line bg-white/55 p-10 text-center text-sm text-muted">No case studies published yet.</div>
        ) : (
          <div className="flex flex-col gap-7">
            {list.map((c, i) => {
              // A short opening paragraph reads as a pull line: highlight it and show the
              // next paragraph as the body. The CMS "result" field, when set, is the highlight.
              const paras = c.summary.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
              const shortLead = paras.length > 1 && paras[0].length <= 120;
              const highlight = c.result || (shortLead ? paras[0] : '');
              const body = shortLead && !c.result ? paras[1] : paras[0];
              return (
              // Editorial card: cover on one side, opening paragraph on the other; every
              // second card is mirrored. Opaque bg, no backdrop-blur (paint cost).
              <article key={c._id} className={`flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_18px_50px_rgba(34,36,90,.09)] md:flex-row ${i % 2 ? 'md:flex-row-reverse' : ''}`}>
                <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[420px] md:basis-[46%] md:shrink-0">
                  {c.coverImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.coverImage} alt={c.title} className="absolute inset-0 h-full w-full object-cover" />
                  ) : (
                    <DcPhoto seed={c._id} className="absolute inset-0" />
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-center gap-[18px] p-6 sm:p-10 lg:px-[52px] lg:py-12">
                  <div className="font-jbmono text-[11px] uppercase tracking-[.16em] text-accent">
                    {c.industry || `Story ${String(i + 1).padStart(2, '0')}`}
                  </div>
                  <h3 className="m-0 text-[24px] font-extrabold leading-[1.15] tracking-[-.02em] text-indigo sm:text-[30px]">{c.title}</h3>
                  {highlight && <p className="m-0 text-[17px] font-semibold leading-[1.5] text-[#2a2b6a] sm:text-[19px]">{highlight}</p>}
                  {body && <p className="m-0 line-clamp-5 text-[15px] leading-[1.7] text-slate sm:text-base">{body}</p>}
                  <button
                    type="button"
                    onClick={() => setOpen(c)}
                    className="mt-1.5 inline-flex cursor-pointer items-center gap-2.5 self-start rounded-[14px] border border-[rgba(42,43,106,.18)] bg-transparent px-[22px] py-[13px] text-sm font-semibold text-indigo transition-colors hover:bg-indigo hover:text-white"
                  >
                    Read the full story
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </button>
                </div>
              </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Portalled to <body>: inside the page wrapper (relative z-[1]) the sticky nav
          would still paint on top, whatever z-index the overlay has. */}
      {open && createPortal(
        <div
          className="fixed inset-0 z-[100] flex font-display animate-overlay-in items-center justify-center bg-[rgba(22,23,58,.55)] p-3 backdrop-blur-[6px] sm:p-6"
          onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
            className="relative flex h-full max-h-[760px] w-full max-w-[1040px] animate-dialog-in flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_40px_120px_rgba(22,23,58,.45)] md:h-[min(86vh,760px)] md:flex-row"
          >
            {/* photo: a banner on phones, a full-height side panel from md up */}
            <div className="relative h-[34%] shrink-0 bg-[#e6e8f3] md:h-auto md:w-[42%]">
              {open.coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={open.coverImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <DcPhoto seed={open._id} className="absolute inset-0" />
              )}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(22,23,58,.35))]" />
            </div>

            {/* story: the only part that scrolls */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:rgba(42,43,106,.25)_transparent] [scrollbar-width:thin]">
              <div className="px-6 pb-10 pt-7 sm:px-10 sm:pt-10 lg:px-12">
                <div className="font-jbmono mb-3 text-[11px] uppercase tracking-[.16em] text-accent">
                  {open.industry || `Story ${String(list.indexOf(open) + 1).padStart(2, '0')}`}
                </div>
                <h3 className="mb-5 pr-10 text-[24px] font-extrabold leading-[1.15] tracking-[-.02em] text-indigo sm:text-[30px]">{open.title}</h3>
                {open.result && <p className="mb-5 text-[18px] font-semibold leading-[1.5] text-[#2a2b6a]">{open.result}</p>}
                <div className="space-y-4 text-[15px] leading-[1.75] text-slate sm:text-[16px]">
                  {open.summary.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute right-3 top-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[rgba(42,43,106,.12)] bg-white/90 text-indigo shadow-[0_6px_18px_rgba(22,23,58,.18)] backdrop-blur transition-colors hover:bg-indigo hover:text-white sm:right-4 sm:top-4"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
