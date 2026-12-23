import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="font-display flex min-h-[70vh] w-full flex-1 flex-col items-center justify-center bg-[#eef0f8] px-6 py-16 text-center text-ink">
      <p className="font-jbmono m-0 text-[12px] uppercase tracking-[.2em] text-accent">404</p>
      <h1 className="mb-3 mt-3 text-[32px] font-extrabold tracking-[-.02em] sm:text-[42px]">We can&apos;t find that page</h1>
      <p className="m-0 max-w-[46ch] text-[16px] leading-[1.6] text-slate">It may have moved, or the link may be wrong.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/products" className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full border-0 bg-indigo px-6 text-[15px] font-bold text-white no-underline transition-colors hover:bg-[#3a3c98]">Browse products</Link>
        <Link href="/" className="inline-flex h-12 items-center justify-center rounded-full border border-[#cfd1e6] bg-white px-6 text-[15px] font-bold text-ink no-underline transition-colors hover:border-ink">Go to homepage</Link>
      </div>
    </main>
  );
}
