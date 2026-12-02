'use client';
import { useMutation } from '@tanstack/react-query';
import { apiFetch } from './api';

export type CodePortal = 'customer' | 'seller' | 'company' | 'employee';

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
