import Link from 'next/link';
import { Icon, categoryIcon, tone } from './visuals';

const rail = 'flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden';

// Category switcher on the results view: pills on desktop, icon circles on mobile.
// hrefFor builds each link so the page decides which filters survive a switch.
export default function CategoryPills({ categories, active, hrefFor }: {
  categories: { name: string; slug: string }[];
  active: string[];
  hrefFor: (slug: string | null) => string;
}) {
  const allOn = active.length === 0;
  const items = [
    { key: '__all', name: 'All products', short: 'All', href: hrefFor(null), icon: 'all' as const, on: allOn, i: 1 },
    ...categories.map((c, i) => ({
      key: c.slug,
      name: c.name,
      short: c.name,
      href: hrefFor(c.slug),
      icon: categoryIcon(c.name),
      on: active.includes(c.slug),
      i,
    })),
  ];

  return (
    <>
      {/* Desktop pills */}
      <nav aria-label="Categories" className={`${rail} hidden gap-2 py-0.5 lg:flex`}>
        {items.map((c) => (
          <Link
            key={c.key}
            href={c.href}
            aria-current={c.on ? 'page' : undefined}
            className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border py-[7px] pl-[7px] pr-3.5 text-[13px] font-semibold no-underline transition-colors ${
              c.on ? 'border-indigo bg-indigo text-white' : 'border-[#dcdeee] bg-white text-ink hover:border-indigo'
            }`}
          >
            <span className={`flex h-7 w-7 items-center justify-center rounded-full ${c.on ? 'bg-white/[.16]' : 'bg-[#f0f1f8]'}`}>
              <Icon name={c.icon} size={15} stroke={c.on ? '#fff' : '#2a2b6a'} width={1.8} />
            </span>
            {c.name}
          </Link>
        ))}
      </nav>

      {/* Mobile circles */}
      {/* py-1 leaves room for the active circle's 4px ring: an overflow-x rail clips vertically too. */}
      <nav aria-label="Categories" className={`${rail} -mx-4 gap-1 px-4 py-1 lg:hidden`}>
        {items.map((c) => {
          const [bg, ink] = tone(c.i);
          return (
            <Link
              key={c.key}
              href={c.href}
              aria-current={c.on ? 'page' : undefined}
              className="flex w-[74px] shrink-0 flex-col items-center gap-1.5 text-ink no-underline"
            >
              <span
                className="flex h-14 w-14 items-center justify-center rounded-full"
                style={{ background: c.on ? '#2a2b6a' : bg, boxShadow: c.on ? '0 0 0 2px #f3f4f9, 0 0 0 4px #2a2b6a' : 'none' }}
              >
                <Icon name={c.icon} size={24} stroke={c.on ? '#fff' : ink} />
              </span>
              <span className={`line-clamp-2 text-center text-[11.5px] leading-[1.2] ${c.on ? 'font-extrabold' : 'font-semibold'}`}>{c.short}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
