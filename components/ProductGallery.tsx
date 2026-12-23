'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Icon, categoryIcon, tone } from '@/components/catalog/visuals';

const chevron = (d: string) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

// Soft grey tile behind every photo. mix-blend-multiply turns a packshot's white
// backdrop into the tile colour, so white-background and lifestyle photos sit alike.
const TILE = 'bg-[#f3f4f8]';

// Product image gallery. The frame is a scroll-snap track, so mobile gets native
// swiping (full-bleed, with dots); on desktop a thumbnail column and hover arrows
// drive the same track by scrolling it.
// `children` is rendered as an overlay on the frame (wishlist button, badge).
export default function ProductGallery({
  images,
  name,
  slug,
  children,
}: {
  images: string[];
  name: string;
  slug: string;
  children?: React.ReactNode;
}) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const count = images.length;
  const multiple = count > 1;

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: ((i + count) % count) * el.clientWidth, behavior: 'smooth' });
  };
  // The track is the source of truth, swiping and the buttons both land here.
  const onScroll = () => {
    const el = track.current;
    if (el?.clientWidth) setActive(Math.round(el.scrollLeft / el.clientWidth)); // width 0 → NaN index
  };

  let seed = 0;
  for (let i = 0; i < slug.length; i++) seed = (seed * 31 + slug.charCodeAt(i)) >>> 0;
  const [tint, ink] = tone(seed);

  const arrow =
    'absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-white text-ink opacity-0 shadow-[0_6px_20px_rgba(22,23,58,.14)] transition-opacity hover:bg-[#f7f8fc] focus-visible:opacity-100 group-hover:opacity-100 lg:flex';

  return (
    <div className="flex w-full flex-col gap-3 lg:flex-row-reverse lg:gap-4">
      {/* Full-bleed on phones: the page gutter is cancelled so the photo meets the screen edges. */}
      <div className="group relative -mx-4 min-w-0 flex-1 sm:mx-0">
        {/* Phones: carry the tile colour up behind the floating site header (rendered above
            this page), so the nav sits on the photo's ground instead of a white strip. */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-40 sm:hidden ${count > 0 ? TILE : ''}`}
          style={count > 0 ? undefined : { background: tint }}
        />
        {count > 0 ? (
          <div className={`relative aspect-square w-full overflow-hidden sm:rounded-[24px] ${TILE}`}>
            <div
              ref={track}
              onScroll={onScroll}
              className="flex h-full w-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {images.map((img, i) => (
                <div key={`${img}-${i}`} className="relative h-full w-full shrink-0 snap-center">
                  <Image
                    src={img}
                    alt={i === 0 ? name : `${name}, image ${i + 1}`}
                    fill
                    className="object-contain p-6 mix-blend-multiply sm:p-10"
                    sizes="(max-width: 1024px) 100vw, 680px"
                    priority={i === 0}
                  />
                </div>
              ))}
            </div>

            {multiple && (
              <>
                <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous image" className={`${arrow} left-4`}>
                  {chevron('M15 6l-6 6 6 6')}
                </button>
                <button type="button" onClick={() => goTo(active + 1)} aria-label="Next image" className={`${arrow} right-4`}>
                  {chevron('M9 6l6 6-6 6')}
                </button>
                {/* Dots on phones and tablets; the desktop has the thumbnail column instead. */}
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5 lg:hidden" aria-hidden="true">
                  {images.map((img, i) => (
                    <span
                      key={`${img}-dot-${i}`}
                      className={`h-1.5 rounded-full transition-all ${active === i ? 'w-5 bg-ink' : 'w-1.5 bg-ink/25'}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="flex aspect-square w-full items-center justify-center sm:rounded-[24px]" style={{ background: tint }}>
            <Icon name={categoryIcon(name)} size="34%" stroke={ink} width={1.1} />
          </div>
        )}
        {children}
      </div>

      {multiple && (
        <div className="hidden lg:flex lg:max-h-[680px] lg:w-[84px] lg:shrink-0 lg:flex-col lg:gap-3 lg:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {images.map((img, i) => (
            <button
              type="button"
              key={`${img}-${i}`}
              onClick={() => goTo(i)}
              aria-label={`View image ${i + 1}`}
              aria-current={active === i}
              className={`relative h-[84px] w-[84px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border-0 p-0 transition-opacity ${TILE} ${
                active === i ? '' : 'opacity-75 hover:opacity-100'
              }`}
            >
              <Image src={img} alt="" fill className="object-contain p-2 mix-blend-multiply" sizes="84px" />
              {/* Drawn over the photo: an inset shadow on the button would sit beneath it. */}
              {active === i && <span aria-hidden="true" className="absolute inset-0 rounded-2xl ring-2 ring-inset ring-ink" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
