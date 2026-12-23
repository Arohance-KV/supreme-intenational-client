'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function ErrorPage({ error, unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="font-display flex min-h-[70vh] w-full flex-1 flex-col items-center justify-center bg-[#eef0f8] px-6 py-16 text-center text-ink">
      <h1 className="m-0 text-[32px] font-extrabold tracking-[-.02em] sm:text-[42px]">This page didn&apos;t load</h1>
      <p className="m-0 mt-3 max-w-[46ch] text-[16px] leading-[1.6] text-slate">Something went wrong on our side. Please try again in a moment.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => unstable_retry()} className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full border-0 bg-indigo px-6 text-[15px] font-bold text-white no-underline transition-colors hover:bg-[#3a3c98]">Try again</button>
        <Link href="/" className="inline-flex h-12 items-center justify-center rounded-full border border-[#cfd1e6] bg-white px-6 text-[15px] font-bold text-ink no-underline transition-colors hover:border-ink">Go to homepage</Link>
      </div>
      {error.digest && <p className="font-jbmono m-0 mt-8 text-[11px] text-slate">Reference: {error.digest}</p>}
    </main>
  );
}
