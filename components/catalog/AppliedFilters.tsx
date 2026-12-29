'use client';

import { appliedFilters, type FilterLabels } from '@/lib/catalogParams';
import { useCatalogUrl } from './CatalogUrl';
import { CloseIcon } from './visuals';

// Chips for the applied filters, above the results. They read the same optimistic URL as the
// sidebar, so unticking a box (or removing a chip) updates both at once, before the new
// results arrive.
export default function AppliedFilters({ labels }: { labels: FilterLabels }) {
  const { params, update, replace } = useCatalogUrl();
  const chips = appliedFilters(params, labels);
  if (chips.length === 0) return null;

  const view = params.get('view');
  return (
    <>
      {chips.map((c) => (
        <button
          key={c.id}
          type="button"
          onClick={() => update(c.remove)}
          aria-label={`Remove filter ${c.label}`}
          className="inline-flex h-[34px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border-0 bg-[#e8e9f6] pl-3.5 pr-2.5 text-[12.5px] font-semibold text-indigo transition-colors hover:bg-[#dcdef2]"
        >
          {c.label}
          <CloseIcon />
        </button>
      ))}
      <button
        type="button"
        onClick={() => replace('all=1' + (view ? `&view=${view}` : ''))}
        className="hidden cursor-pointer border-0 bg-transparent px-1 py-[7px] text-[12.5px] font-bold text-[#0f7c72] hover:text-indigo lg:inline"
      >
        Clear all
      </button>
    </>
  );
}
