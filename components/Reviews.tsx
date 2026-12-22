'use client';
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch, ApiError } from '@/lib/api';
import { useAuth } from '@/lib/auth';

interface Review {
  _id: string;
  title: string;
  body?: string;
  images?: string[];
  reviewerName?: string;
  userId?: { firstName?: string; lastName?: string; email?: string } | string;
  createdAt: string;
  isAdminCreated?: boolean;
}

interface ReviewsResponse {
  reviews: Review[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

interface ReviewsProps {
  slug: string;
}

function ReviewForm({ slug, onSuccess }: { slug: string; onSuccess: () => void }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [formError, setFormError] = useState('');

  const mutation = useMutation({
    mutationFn: () =>
      apiFetch(`/catalog/products/${slug}/reviews`, {
        method: 'POST',
        body: { title, body: body || undefined },
      }),
    onSuccess: () => {
      setTitle('');
      setBody('');
      setFormError('');
      onSuccess();
    },
    onError: (err) => {
      setFormError(err instanceof ApiError ? err.message : 'Failed to submit review.');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError('Title is required.');
      return;
    }
    setFormError('');
    mutation.mutate();
  };

  const field =
    'w-full rounded-xl border border-[#dcdeee] bg-white px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-[#8a8ca6] focus:border-indigo';

  return (
    <form onSubmit={handleSubmit} className="font-display flex flex-col gap-4 rounded-[20px] bg-[#f6f7fb] p-4 sm:p-6">
      <div>
        <label htmlFor="review-title" className="mb-1.5 block text-[13px] font-semibold text-ink">
          Title <span className="text-[#c0392b]">*</span>
        </label>
        <input
          id="review-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
          placeholder="Summary of your experience"
          className={field}
        />
      </div>

      <div>
        <label htmlFor="review-body" className="mb-1.5 block text-[13px] font-semibold text-ink">Comment (optional)</label>
        <textarea
          id="review-body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          maxLength={2000}
          rows={4}
          placeholder="Share your experience in detail…"
          className={`${field} resize-none`}
        />
        <p className="m-0 mt-1 text-right text-[12px] text-[#8a8ca6]">{body.length}/2000</p>
      </div>

      {(formError || mutation.isError) && <p className="m-0 text-sm text-[#c0392b]">{formError}</p>}
      {mutation.isSuccess && <p className="m-0 text-sm font-semibold text-[#0f7c72]">Thanks, your review was submitted.</p>}

      <button
        type="submit"
        disabled={mutation.isPending}
        className="h-11 w-fit cursor-pointer rounded-full border-0 bg-indigo px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#3a3c98] disabled:opacity-50"
      >
        {mutation.isPending ? 'Submitting…' : 'Submit review'}
      </button>
    </form>
  );
}

const dateFmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function Reviews({ slug }: ReviewsProps) {
  const { isLoggedIn } = useAuth();
  const queryClient = useQueryClient();
  const [writing, setWriting] = useState(false);

  const { data, isLoading, isError, error } = useQuery<ReviewsResponse>({
    queryKey: ['reviews', slug],
    queryFn: () => apiFetch<ReviewsResponse>(`/catalog/products/${slug}/reviews`),
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['reviews', slug] });
  };

  const total = data?.pagination.total ?? 0;

  return (
    <div className="font-display flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="m-0 text-[24px] font-extrabold tracking-[-.02em] text-ink">
          Reviews{total > 0 && <span className="ml-2 text-[16px] font-semibold text-[#8a8ca6]">{total}</span>}
        </h2>
        {isLoggedIn ? (
          <button
            type="button"
            onClick={() => setWriting((w) => !w)}
            aria-expanded={writing}
            className="h-11 cursor-pointer rounded-full border border-[#cfd1e6] bg-white px-5 text-[14px] font-bold text-ink transition-colors hover:border-indigo hover:text-indigo"
          >
            {writing ? 'Cancel' : 'Write a review'}
          </button>
        ) : (
          <a
            href="/login"
            className="inline-flex h-11 items-center rounded-full border border-[#cfd1e6] bg-white px-5 text-[14px] font-bold text-ink no-underline transition-colors hover:border-indigo hover:text-indigo"
          >
            Sign in to write a review
          </a>
        )}
      </div>

      {isLoggedIn && writing && <ReviewForm slug={slug} onSuccess={invalidate} />}

      {isLoading && (
        <div className="flex flex-col gap-3">
          {[1, 2].map((i) => (
            <div key={i} className="h-20 animate-pulse rounded-2xl bg-[#f3f4f8]" />
          ))}
        </div>
      )}

      {isError && (
        <p className="m-0 text-sm text-[#c0392b]">
          {error instanceof ApiError ? error.message : 'Failed to load reviews.'}
        </p>
      )}

      {data && data.reviews.length === 0 && (
        <div className="rounded-[20px] bg-[#f6f7fb] px-5 py-8 text-center">
          <p className="m-0 text-[15px] font-semibold text-ink">No reviews yet</p>
          <p className="m-0 mt-1 text-[13px] text-slate">Bought this for your team? Tell other buyers how it went.</p>
        </div>
      )}

      {data && data.reviews.length > 0 && (
        <ul className="m-0 grid list-none gap-x-12 p-0 lg:grid-cols-2">
          {data.reviews.map((review) => {
            const authorName =
              review.reviewerName ??
              (typeof review.userId === 'object' && review.userId
                ? `${review.userId.firstName ?? ''} ${review.userId.lastName ?? ''}`.trim() ||
                  review.userId.email
                : 'Anonymous');
            const initial = (authorName?.trim()[0] ?? '?').toUpperCase();

            return (
              <li key={review._id} className="flex flex-col gap-2 border-t border-[#eceef6] py-5">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eef0fb] text-[13px] font-bold text-indigo">
                    {initial}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-semibold text-ink">{authorName}</div>
                    <div className="text-[12px] text-[#8a8ca6]">{dateFmt.format(new Date(review.createdAt))}</div>
                  </div>
                </div>
                <p className="m-0 mt-1 text-[15px] font-bold text-ink">{review.title}</p>
                {review.body && <p className="m-0 whitespace-pre-line text-[14px] leading-relaxed text-slate">{review.body}</p>}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
