'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useResetPassword } from '@/lib/userAuth';
import { ApiError } from '@/lib/api';
import DcWordmark from '@/components/DcWordmark';
import { mesh, card, input, label, primaryBtn, errorBanner } from '@/lib/authStyles';

function RequestNewLink() {
  return (
    <Link href="/forgot-password" className="font-medium text-accent hover:underline">Request a new link</Link>
  );
}

function ResetPasswordForm() {
  const token = useSearchParams().get('token');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [matchError, setMatchError] = useState('');
  const { mutate: reset, isPending, isSuccess, error } = useResetPassword();

  if (!token) {
    return (
      <div className="space-y-4 text-sm">
        <div role="alert" className={errorBanner}>This reset link is incomplete.</div>
        <RequestNewLink />
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="space-y-4">
        <p role="status" className="rounded-[13px] border border-[rgba(31,170,107,.3)] bg-[rgba(31,170,107,.1)] p-3 text-sm text-[#1a7a4e]">
          Your password has been changed. Sign in with your new password.
        </p>
        <Link href="/login" className={`${primaryBtn} block text-center no-underline`}>Sign in</Link>
      </div>
    );
  }

  const expired = error instanceof ApiError && error.status === 400;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (password !== confirm) {
          setMatchError('Passwords do not match.');
          return;
        }
        setMatchError('');
        reset({ token, password });
      }}
      className="space-y-4"
    >
      {error && (
        <div role="alert" className={errorBanner}>
          {expired
            ? <>This reset link is invalid or has expired. <RequestNewLink /></>
            : error instanceof ApiError ? error.message : 'Something went wrong. Please try again.'}
        </div>
      )}
      <div>
        <label htmlFor="password" className={label}>New password</label>
        <input id="password" type="password" required minLength={8} autoComplete="new-password" aria-describedby="password-hint" value={password} onChange={(e) => setPassword(e.target.value)} className={input} placeholder="••••••••" />
        <p id="password-hint" className="mt-1.5 text-xs text-slate">At least 8 characters</p>
      </div>
      <div>
        <label htmlFor="confirm" className={label}>Confirm new password</label>
        <input id="confirm" type="password" required autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={input} placeholder="••••••••" />
      </div>
      {matchError && <p role="alert" className="text-sm text-[#c23f3a]">{matchError}</p>}
      <button type="submit" disabled={isPending} className={primaryBtn}>
        {isPending ? 'Saving…' : 'Change password'}
      </button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className={`flex min-h-screen items-center justify-center px-4 py-10 font-display ${mesh}`}>
      <div className={card}>
        <Link href="/" className="mb-6 inline-block no-underline"><DcWordmark /></Link>
        <p className="font-jbmono text-[11px] uppercase tracking-[.14em] text-accent">B2B Account</p>
        <h1 className="mb-2 mt-1 text-2xl font-extrabold tracking-[-.02em] text-ink">Reset password</h1>
        <p className="mb-6 text-sm text-slate">Choose a new password for your account.</p>
        <Suspense fallback={<p className="text-sm text-slate">Loading…</p>}>
          <ResetPasswordForm />
        </Suspense>
      </div>
    </div>
  );
}
