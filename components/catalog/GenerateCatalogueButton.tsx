'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import GenerateCatalogueModal from '@/components/GenerateCatalogueModal';
import { DocIcon } from './visuals';

// Teal "Generate Catalogue" action. Logged-out buyers go to login first.
// Below sm it shrinks to an icon button so it fits beside the search box.
export default function GenerateCatalogueButton() {
  const { isLoggedIn } = useAuth();
  const [open, setOpen] = useState(false);
  const cls =
    'inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[14px] border-0 bg-[#128a7e] text-sm font-semibold text-white no-underline shadow-[0_8px_22px_rgba(23,155,142,.28)] transition-colors hover:bg-[#0f7c72] sm:w-auto sm:px-[18px] lg:h-[50px]';
  const body = (
    <>
      <DocIcon />
      <span className="hidden sm:inline">Generate Catalogue</span>
    </>
  );

  if (!isLoggedIn) {
    return <Link href="/login" aria-label="Generate catalogue" className={cls}>{body}</Link>;
  }
  return (
    <>
      <button type="button" aria-label="Generate catalogue" onClick={() => setOpen(true)} className={cls}>{body}</button>
      <GenerateCatalogueModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
