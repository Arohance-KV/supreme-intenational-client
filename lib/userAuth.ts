'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { apiFetch } from './api';
import { useAuth } from './auth';

type LoginBody = { email: string; password: string } | { email: string; code: string };

interface SignupBody {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  isdCode?: string;
  phoneNumber?: string;
}

interface AuthResponse {
  accessToken: string;
}

// The signed-in customer's own profile. `b2bStatus` is optional because legacy
// cached profiles / users created before the approval backfill migration ran
// won't carry it: treat a missing value as approved, not locked out.
export interface Profile {
  firstName: string;
  lastName?: string;
  email: string;
  b2bStatus?: 'pending' | 'approved' | 'rejected';
  // Server-derived: false when a self-signup individual has no assigned sales rep yet.
  // Missing on legacy cached profiles: treat absence as allowed.
  canRequestQuotation?: boolean;
}

// Shared with app/account/page.tsx's ['profile'] query key so both consumers
// hit the same cache entry instead of double-fetching.
export function useProfile(enabled: boolean) {
  return useQuery<Profile>({
    queryKey: ['profile'],
    queryFn: () => apiFetch<Profile>('/auth/profile'),
    enabled,
  });
}

export function useLogin() {
  const { login } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: LoginBody) =>
      apiFetch<AuthResponse>('/auth/login', { method: 'POST', body }),
    onSuccess: async (data) => {
      login(data.accessToken);
      try {
        await apiFetch('/cart/merge', { method: 'POST' });
      } catch {
        // ignore cart merge errors
      }
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      router.push('/');
    },
  });
}

export function useSignup() {
  const { login } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: SignupBody) =>
      apiFetch<AuthResponse>('/auth/signup', { method: 'POST', body }),
    onSuccess: async (data) => {
      login(data.accessToken);
      try {
        await apiFetch('/cart/merge', { method: 'POST' });
      } catch {
        // ignore cart merge errors
      }
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      router.push('/');
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (body: { email: string }) =>
      apiFetch<boolean>('/auth/reset-password', { method: 'POST', body }),
  });
}

export function useResetPassword() {
  const { logout } = useAuth();
  return useMutation({
    mutationFn: ({ token, password }: { token: string; password: string }) =>
      apiFetch<boolean>(`/auth/reset-password/${encodeURIComponent(token)}`, { method: 'PATCH', body: { password } }),
    // The server ended every session, so drop the signed-in state in this browser too.
    onSuccess: () => logout(),
  });
}
