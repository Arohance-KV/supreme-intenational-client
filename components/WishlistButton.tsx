'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { useWishlist, useWishlistMutations } from '@/lib/wishlist';

// Sits over a ProductCard's image. react-query dedupes the ['wishlist'] query, so many
// buttons on a page share one fetch. Positioned as a sibling of the card's <Link> (not
// nested inside it) to keep valid markup and stop the click from navigating.
// className replaces the default position/size (the products page sets its own).
export default function WishlistButton({ productId, className }: { productId: string; className?: string }) {
  const { isLoggedIn } = useAuth();
  const router = useRouter();
  const { data } = useWishlist(isLoggedIn);
  const { add, remove } = useWishlistMutations();
  const saved = !!data?.products.some((p) => p._id === productId);
  const pending = add.isPending || remove.isPending;

  const toggle = () => {
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }
    (saved ? remove : add).mutate(productId);
  };

  if (className) {
    return (
      <button
        type="button"
        onClick={toggle}
        disabled={pending}
        aria-pressed={saved}
        aria-label={saved ? 'Remove from saved items' : 'Add to wishlist'}
        className={`z-[2] flex cursor-pointer items-center justify-center rounded-full border-0 transition-transform hover:scale-110 disabled:opacity-60 ${
          saved ? 'bg-[#128a7e] text-white' : 'bg-white/[.92] text-indigo'
        } ${className}`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
        </svg>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={pending}
      aria-pressed={saved}
      aria-label={saved ? 'Remove from saved items' : 'Save item'}
      className={`absolute right-[22px] top-[22px] z-[2] flex h-[30px] w-[30px] items-center justify-center rounded-full text-[15px] shadow-[0_2px_8px_rgba(34,36,90,.15)] transition-transform hover:scale-110 disabled:opacity-60 ${
        saved ? 'bg-accent text-white' : 'bg-white/85 text-slate'
      }`}
    >
      {saved ? '♥' : '♡'}
    </button>
  );
}
