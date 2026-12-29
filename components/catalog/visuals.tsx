// Line icons + tint tones from the products-page design. Categories come from the
// DB with free-text names, so each gets an icon by keyword and a tone by position.

const ICONS = {
  all: 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
  // One drawing per live category, so each tile shows what the category holds.
  trolley: 'M9.5 6.5V3.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3 M8 6.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2z M10 9.5v6.5 M14 9.5v6.5 M8 20.5a1 1 0 1 0 2 0a1 1 0 1 0-2 0 M14 20.5a1 1 0 1 0 2 0a1 1 0 1 0-2 0',
  backpack: 'M10 4.6V4a2 2 0 0 1 4 0v.6 M6.5 10.5a5.5 5.5 0 0 1 11 0V19a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2z M9 14h6v3.5a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z M9 14v-1 M15 14v-1 M10.5 9.5h3 M6.5 13H5a1 1 0 0 0-1 1v4 M17.5 13H19a1 1 0 0 1 1 1v4',
  nib: 'M9.5 2.5h5v4h-5z M8.5 6.5h7c0 4.5-1.2 8-3.5 14.5C9.7 14.5 8.5 11 8.5 6.5z M10.8 11.5a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0 M12 12.7V18',
  perfume: 'M9.5 3.5h4v3h-4z M10.5 6.5v2 M12.5 6.5v2 M7 8.5h9a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8.5a2 2 0 0 1 2-2z M8.5 14.5h6 M16 4.5h1.5 M16.2 2.6l1.2-.7 M16.2 6.4l1.2.7 M19.5 4.5h.01',
  mixer: 'M8 3h8l-1 9.5H9z M8.3 5.5h7.4 M15.7 5h1.8a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1h-2.3 M10.5 10.5h3 M9 12.5h6 M7 14.5h10l1 6.5H6z M10.7 17.7a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0',
  headphones: 'M4.5 15v-3a7.5 7.5 0 0 1 15 0v3 M4.5 14.5h1.8a1.2 1.2 0 0 1 1.2 1.2v4.1a1.2 1.2 0 0 1-1.2 1.2H5.7a1.2 1.2 0 0 1-1.2-1.2z M19.5 14.5h-1.8a1.2 1.2 0 0 0-1.2 1.2v4.1a1.2 1.2 0 0 0 1.2 1.2h.6a1.2 1.2 0 0 0 1.2-1.2z M9.5 6.6a6 6 0 0 1 5 0',
  polo: 'M8.5 3.5L4 6l1.6 4 1.9-.9v11.4h9V9.1l1.9.9L20 6l-4.5-2.5 M8.5 3.5h7 M8.5 3.5l1.7 4 1.8-2 1.8 2 1.7-4 M12 9.2h.01 M12 11.7h.01',
  watch: 'M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0 M9 7.4l.8-4.4h4.4l.8 4.4 M9 16.6l.8 4.4h4.4l.8-4.4 M12 9.5V12l1.7 1 M17 11h1.3v2H17',
  pot: 'M12 6.5V5 M10.5 5h3 M6 10a6 3.5 0 0 1 12 0 M4 10h16 M5.5 10v7.5A2.5 2.5 0 0 0 8 20h8a2.5 2.5 0 0 0 2.5-2.5V10 M5.5 12.5H3.5 M18.5 12.5h2',
  bed: 'M3.5 5v15 M3.5 13.5h17V20 M3.5 17.5h17 M6 11a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 11 11v2.5H6z M12.5 13.5v-3a1.5 1.5 0 0 1 1.5-1.5h4.5a2 2 0 0 1 2 2v2.5',
  brandtag: 'M3.5 11.6V4.5a1 1 0 0 1 1-1h7.1a1 1 0 0 1 .7.3l8.2 8.2a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0L3.8 12.3a1 1 0 0 1-.3-.7z M6.8 7.5a.7.7 0 1 0 1.4 0a.7.7 0 1 0-1.4 0 M13 10.2l.68 1.87 1.98.06-1.57 1.23.56 1.91L13 14.15l-1.65 1.12.56-1.91-1.57-1.23 1.98-.06z',
  printer: 'M7 8V3.5h10V8 M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M7 13.5h10v7H7z M9.5 16h5 M9.5 18.3h3 M17.5 10.8h.01',
  cart: 'M2.5 4h2.3l2.4 11.5h10.3l2-8H5.6 M8 19.5a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0 M15.2 19.5a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0 M9.5 7.5V4.5h3v3 M14 7.5V5.5h3v2',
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

// First match wins, so more specific words come first. The first block covers the
// live categories: "Home Appliances" must hit mixer before "home" hits bed, and the
// Elate rule is anchored so a "Milton Unisteel Elate" bottle doesn't get a trolley.
const KEYWORDS: [RegExp, IconName][] = [
  [/^elate\b/i, 'trolley'],
  [/appliance|mixer|grinder|kettle|fryer|toaster/i, 'mixer'],
  [/kitchen|dining|cookware|utensil|dinnerware/i, 'pot'],
  [/\bhome\b|living|bedding|bedsheet|furnish|linen/i, 'bed'],
  [/watch/i, 'watch'],
  [/brand|reminder|merch|promo/i, 'brandtag'],
  [/print|packag/i, 'printer'],
  [/fmcg|grocery|consumable/i, 'cart'],
  [/groom|hygiene|personal care|fragrance|perfume|scent|deo/i, 'perfume'],
  [/writing|instrument|\bpens?\b|stationery/i, 'nib'],
  [/electronic|tech|gadget|audio|speaker|headphone|earphone|charger|power bank/i, 'headphones'],
  [/apparel|shirt|polo|jacket|hoodie|cloth|uniform/i, 'polo'],
  [/bag|backpack|luggage/i, 'backpack'],
  [/hamper|basket|dry fruit/i, 'hamper'],
  [/gift|combo|\bkit\b/i, 'gift'],
  [/mug|cup/i, 'mug'],
  [/tumbler|glass|sipper/i, 'tumbler'],
  [/bottle|drink|flask|water/i, 'bottle'],
  [/bag|backpack|pouch|luggage|travel/i, 'bag'],
  [/cap|hat|headwear/i, 'cap'],
  // \b keeps "steel" (and so every steel bottle or pot) from reading as a tee.
  [/\btees?\b|\bwear\b/i, 'tee'],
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
