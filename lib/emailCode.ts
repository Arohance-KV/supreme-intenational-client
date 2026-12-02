'use client';
import { useMutation } from '@tanstack/react-query';
import { ApiError, apiFetch } from './api';

export type CodePortal = 'customer' | 'seller' | 'company' | 'employee';

// Signup/apply rejected because the email verification was used up or older than 30 min.
export const isVerificationExpired = (err: unknown) =>
  err instanceof ApiError && err.message === 'EMAIL_NOT_VERIFIED';
export const VERIFICATION_EXPIRED_MSG = 'Your email verification expired. Please verify your email again.';

export function useRequestCode() {
  return useMutation<
    { sent: true },
    Error,
    { email: string; portal: CodePortal; purpose: 'signup' | 'login' }
  >({
    mutationFn: (body) =>
      apiFetch<{ sent: true }>('/auth/otp/request', { method: 'POST', body }),
  });
}

export function useVerifySignupCode() {
  return useMutation<
    { verified: true },
    Error,
    { email: string; portal: 'customer' | 'seller'; code: string }
  >({
    mutationFn: (body) =>
      apiFetch<{ verified: true }>('/auth/otp/verify', { method: 'POST', body }),
  });
}
