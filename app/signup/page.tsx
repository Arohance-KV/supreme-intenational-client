'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSignup } from '@/lib/userAuth';
import { ApiError } from '@/lib/api';
import DcWordmark from '@/components/DcWordmark';
import EmailCodeField from '@/components/EmailCodeField';
import { isVerificationExpired, VERIFICATION_EXPIRED_MSG } from '@/lib/emailCode';

// Design-system auth styles (see DESIGN_SYSTEM.md). Mirrors /login.
import { mesh, card, input, label, primaryBtn, errorBanner } from '@/lib/authStyles';

export default function SignupPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    isdCode: '',
    phoneNumber: '',
  });

  const [verified, setVerified] = useState(false);
  const [codeKey, setCodeKey] = useState(0); // bump to remount (reset) the email code field
  const { mutate: signup, isPending, error } = useSignup();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      password: form.password,
      ...(form.isdCode ? { isdCode: form.isdCode } : {}),
      ...(form.phoneNumber ? { phoneNumber: form.phoneNumber } : {}),
    };
    signup(body, {
      onError: (err) => {
        if (!isVerificationExpired(err)) return;
        setCodeKey((k) => k + 1);
        setVerified(false);
      },
    });
  };

  return (
    <div className={`flex min-h-screen items-center justify-center px-4 py-10 font-display ${mesh}`}>
      <div className={card}>
        <Link href="/" className="mb-6 inline-block no-underline"><DcWordmark /></Link>
        <p className="font-jbmono text-[11px] uppercase tracking-[.14em] text-accent">B2B Account</p>
        <h1 className="mb-2 mt-1 text-2xl font-extrabold tracking-[-.02em] text-ink">Create account</h1>
        <p className="mb-6 text-sm text-slate">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-accent hover:underline">Sign in</Link>
        </p>

        {error && (
          <div className={`mb-4 ${errorBanner}`}>
            {isVerificationExpired(error)
              ? VERIFICATION_EXPIRED_MSG
              : error instanceof ApiError ? error.message : 'Something went wrong. Please try again.'}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="firstName" className={label}>First name</label>
              <input id="firstName" name="firstName" type="text" required value={form.firstName} onChange={handleChange} className={input} placeholder="Jane" />
            </div>
            <div>
              <label htmlFor="lastName" className={label}>Last name</label>
              <input id="lastName" name="lastName" type="text" required value={form.lastName} onChange={handleChange} className={input} placeholder="Doe" />
            </div>
          </div>

          <EmailCodeField
            key={codeKey}
            portal="customer"
            mode="verify"
            email={form.email}
            onEmailChange={(email) => setForm((prev) => ({ ...prev, email }))}
            onVerifiedChange={setVerified}
          />

          <div>
            <label htmlFor="password" className={label}>Password</label>
            <input id="password" name="password" type="password" required minLength={8} aria-describedby="password-hint" value={form.password} onChange={handleChange} className={input} placeholder="••••••••" />
            <p id="password-hint" className="mt-1.5 text-xs text-slate">At least 8 characters</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="isdCode" className={label}>ISD code</label>
              <input id="isdCode" name="isdCode" type="text" value={form.isdCode} onChange={handleChange} className={input} placeholder="+91" />
            </div>
            <div className="col-span-2">
              <label htmlFor="phoneNumber" className={label}>Phone number</label>
              <input id="phoneNumber" name="phoneNumber" type="tel" value={form.phoneNumber} onChange={handleChange} className={input} placeholder="98765 43210" />
            </div>
          </div>

          {!verified && <p className="text-xs text-slate">Verify your email to continue</p>}
          <button type="submit" disabled={!verified || isPending} className={primaryBtn}>
            {isPending ? 'Creating account…' : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  );
}
