'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForgotPassword } from '@/lib/userAuth';
import { ApiError } from '@/lib/api';
import DcWordmark from '@/components/DcWordmark';
import { mesh, card, input, label, primaryBtn, errorBanner } from '@/lib/authStyles';

function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const { mutate: forgot, isPending, isSuccess, error } = useForgotPassword();

  if (isSuccess) {
    return (
      <p role="status" className="rounded-[13px] border border-[rgba(31,170,107,.3)] bg-[rgba(31,170,107,.1)] p-3 text-sm text-[#1a7a4e]">
        If an account exists for {email}, a reset link is on its way. Check your spam folder if you don&apos;t see it.
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        forgot({ email });
      }}
      className="space-y-4"
    >
      {error && (
        <div role="alert" className={errorBanner}>
          {error instanceof ApiError ? error.message : 'Something went wrong. Please try again.'}
        </div>
      )}
      <div>
        <label htmlFor="email" className={label}>Email</label>
        <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} placeholder="you@example.com" />
      </div>
      <button type="submit" disabled={isPending} className={primaryBtn}>
        {isPending ? 'Sending…' : 'Send reset link'}
      </button>
    </form>
  );
}

export default function ForgotPasswordPage() {
  return (
    <div className={`flex min-h-screen items-center justify-center px-4 py-10 font-display ${mesh}`}>
      <div className={card}>
        <Link href="/" className="mb-6 inline-block no-underline"><DcWordmark /></Link>
        <p className="font-jbmono text-[11px] uppercase tracking-[.14em] text-accent">B2B Account</p>
        <h1 className="mb-2 mt-1 text-2xl font-extrabold tracking-[-.02em] text-ink">Forgot password</h1>
        <p className="mb-6 text-sm text-slate">Enter your email and we&apos;ll send you a link to choose a new password.</p>
        <ForgotPasswordForm />
        <p className="mt-5 text-center text-sm">
          <Link href="/login" className="font-medium text-accent hover:underline">Back to sign in</Link>
        </p>
      </div>
    </div>
  );
}
