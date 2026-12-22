// Line icons + tint tones from the products-page design. Categories come from the
// DB with free-text names, so each gets an icon by keyword and a tone by position.

const ICONS = {
  all: 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
  bottle: 'M10 2h4v3l1.5 2.5V20a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V7.5L10 5z M8.5 11h7',
  mug: 'M5 8h11v7a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z M16 10h1.5a2.5 2.5 0 0 1 0 5H16 M8 3v2 M11 3v2',
  tumbler: 'M6 4h12 M7 4l1.5 16a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1L17 4 M7.5 9h9',
  bag: 'M4 8h16l-1.2 12.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8z M9 8V6a3 3 0 0 1 6 0v2',
  tee: 'M8 3L3 6l2 4 2-1v12h10V9l2 1 2-4-5-3a4 4 0 0 1-8 0z',
  gift: 'M4 11h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z M3 7h18v4H3z M12 7v14 M12 7H8.5a2 2 0 1 1 0-4C11 3 12 7 12 7z M12 7h3.5a2 2 0 1 0 0-4C13 3 12 7 12 7z',
  pen: 'M15 4l5 5-11 11H4v-5z M13 6l5 5',
  notebook: 'M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6z M9 3v18 M12 8h4 M12 12h4',
  tech: 'M4 16v-4a8 8 0 0 1 16 0v4 M4 15h3v6H5a1 1 0 0 1-1-1z M20 15h-3v6h2a1 1 0 0 0 1-1z',
  scent: 'M10 3h4v3h-4z M8 6h8a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z M9 13h6',
  desk: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2',
  leaf: 'M5 19C5 10 11 5 20 4c0 9-5 15-14 15z M5 19l7-7',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0z M8 6H5a3 3 0 0 0 3 4 M16 6h3a3 3 0 0 1-3 4 M12 13v4 M9.5 17h5v4h-5z',
  hamper: 'M3 10h18l-2 10a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z M7 10l5-6 5 6 M8 14v3 M12 14v3 M16 14v3',
  cap: 'M4 16a8 8 0 0 1 16 0z M20 16h2 M12 8V6',
  box: 'M4 8l8-4 8 4v8l-8 4-8-4z M4 8l8 4 8-4 M12 12v8',
} as const;

export type IconName = keyof typeof ICONS;

// First match wins, so more specific words come first.
const KEYWORDS: [RegExp, IconName][] = [
  [/hamper|basket|dry fruit/i, 'hamper'],
  [/gift|combo|kit/i, 'gift'],
  [/mug|cup/i, 'mug'],
  [/tumbler|glass|sipper/i, 'tumbler'],
  [/bottle|drink|flask|water/i, 'bottle'],
  [/bag|backpack|pouch|luggage|travel/i, 'bag'],
  [/cap|hat|headwear/i, 'cap'],
  [/apparel|shirt|tee|polo|jacket|hoodie|cloth|wear|uniform/i, 'tee'],
  [/pen|writing|stationery/i, 'pen'],
  [/note|diary|planner|journal/i, 'notebook'],
  [/tech|gadget|electronic|speaker|audio|charger|power|usb|mobile/i, 'tech'],
  [/fragrance|perfume|scent|deo|candle/i, 'scent'],
  [/desk|clock|office|organi[sz]er/i, 'desk'],
  [/eco|bamboo|jute|green|sustain|plant/i, 'leaf'],
  [/award|trophy|memento|medal/i, 'trophy'],
  [/pack|box/i, 'box'],
];

export function categoryIcon(name: string): IconName {
  return KEYWORDS.find(([re]) => re.test(name))?.[1] ?? 'box';
}

// [tint background, ink] pairs; ink passes 4.5:1 on its tint.
const TONES: [string, string][] = [
  ['#e2f3f0', '#0f6f66'], // teal
  ['#eceefb', '#2a2b6a'], // indigo
  ['#e6f0fa', '#1f5b94'], // sky
  ['#f9ebee', '#9a3550'], // rose
  ['#f5efe4', '#7a5a1e'], // sand
  ['#f0eafa', '#5b3fa0'], // violet
];

export function tone(i: number): [string, string] {
  return TONES[((i % TONES.length) + TONES.length) % TONES.length];
}

export function Icon({ name, size = 24, stroke = 'currentColor', width = 1.6, className }: {
  name: IconName;
  size?: number | string;
  stroke?: string;
  width?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M20 20l-4-4" />
    </svg>
  );
}

export function DocIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 12h6 M9 16h6 M17 20H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12 M18 6L6 18" />
    </svg>
  );
}

// Budget-per-piece presets shared by the browse chips and the price filter.
export const BUDGETS: { label: string; min?: number; max?: number }[] = [
  { label: 'Under ₹250', max: 250 },
  { label: '₹250 – ₹500', min: 250, max: 500 },
  { label: '₹500 – ₹1,000', min: 500, max: 1000 },
  { label: '₹1,000 – ₹2,500', min: 1000, max: 2500 },
  { label: '₹2,500 +', min: 2500 },
];
