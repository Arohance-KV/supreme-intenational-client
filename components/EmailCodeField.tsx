'use client';
import { useEffect, useRef, useState } from 'react';
import { errorBanner, input, label } from '@/lib/authStyles';
import { useRequestCode, useVerifySignupCode, type CodePortal } from '@/lib/emailCode';

const RESEND_SECONDS = 30;

const secondaryBtn =
  'rounded-[13px] px-4 py-3 border border-line bg-white/65 text-sm font-semibold text-ink whitespace-nowrap transition-colors hover:border-indigo disabled:opacity-50 disabled:cursor-not-allowed';

interface Props {
  portal: CodePortal;
  mode: 'verify' | 'login';
  email: string;
  onEmailChange: (email: string) => void;
  onCodeChange?: (code: string) => void;
  onVerifiedChange?: (verified: boolean) => void;
}

export default function EmailCodeField({
  portal,
  mode,
  email,
  onEmailChange,
  onCodeChange,
  onVerifiedChange,
}: Props) {
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState('');
  const [verifiedEmail, setVerifiedEmail] = useState<string | null>(null);
  const [wait, setWait] = useState(0);
  const request = useRequestCode();
  const verify = useVerifySignupCode();
  const verified = verifiedEmail !== null && verifiedEmail === email.trim();

  // Tell the parent when a verified email stops matching (e.g. autofill / form restore).
  const wasVerified = useRef(false);
  useEffect(() => {
    if (wasVerified.current && !verified) onVerifiedChange?.(false);
    wasVerified.current = verified;
  }, [verified, onVerifiedChange]);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const send = () =>
    request.mutate(
      { email: email.trim(), portal, purpose: mode === 'verify' ? 'signup' : 'login' },
      {
        onSuccess: () => {
          setSent(true);
          setWait(RESEND_SECONDS);
        },
      },
    );

  const changeCode = (v: string) => {
    const digits = v.replace(/\D/g, '').slice(0, 6);
    setCode(digits);
    onCodeChange?.(digits);
  };

  const doVerify = () =>
    verify.mutate(
      { email: email.trim(), portal: portal as 'customer' | 'seller', code },
      {
        onSuccess: () => {
          setVerifiedEmail(email.trim());
          onVerifiedChange?.(true);
        },
      },
    );

  const reset = () => {
    setSent(false);
    setVerifiedEmail(null);
    setCode('');
    setWait(0);
    request.reset();
    verify.reset();
    onCodeChange?.('');
  };

  const error = request.error?.message ?? verify.error?.message;

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <div className="flex gap-2">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={input}
            value={email}
            readOnly={verified}
            onChange={(e) => {
              if (sent) reset();
              onEmailChange(e.target.value);
            }}
          />
          {!verified && (
            <button
              type="button"
              className={secondaryBtn}
              disabled={!email.trim() || request.isPending || (sent && wait > 0)}
              onClick={send}
            >
              {request.isPending ? 'Sending…' : sent ? 'Resend code' : 'Send code'}
            </button>
          )}
        </div>
        {verified && (
          <p className="mt-1.5 text-sm text-slate">
            Email verified.{' '}
            <button type="button" onClick={reset} className="text-indigo underline">
              Change
            </button>
          </p>
        )}
        {sent && !verified && wait > 0 && (
          <p className="mt-1.5 text-xs text-muted">Resend available in {wait}s</p>
        )}
      </div>

      {sent && !verified && (
        <div>
          <label htmlFor="email-code" className={label}>
            6-digit code
          </label>
          <div className="flex gap-2">
            <input
              id="email-code"
              name="code"
              inputMode="numeric"
              maxLength={6}
              autoComplete="one-time-code"
              className={input}
              value={code}
              onChange={(e) => changeCode(e.target.value)}
            />
            {mode === 'verify' && (
              <button
                type="button"
                className={secondaryBtn}
                disabled={code.length !== 6 || verify.isPending}
                onClick={doVerify}
              >
                {verify.isPending ? 'Verifying…' : 'Verify'}
              </button>
            )}
          </div>
        </div>
      )}

      {error && (
        <div role="alert" className={errorBanner}>
          {error}
        </div>
      )}
    </div>
  );
}
