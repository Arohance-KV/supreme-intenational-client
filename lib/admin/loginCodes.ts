import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { adminFetch } from './api';

export interface LoginCodeRow {
  _id: string;
  email: string;
  portal: 'customer' | 'seller' | 'company' | 'employee';
  purpose: 'signup' | 'login';
  code: string;
  status: 'valid' | 'verified' | 'used' | 'expired' | 'locked';
  createdAt: string;
  expiresAt: string;
}

export interface LoginCodesPage {
  items: LoginCodeRow[];
  pagination: { total: number; page: number; limit: number; pages: number };
}

export function useAdminLoginCodes({ search, page }: { search: string; page: number }) {
  return useQuery<LoginCodesPage>({
    queryKey: ['admin', 'login-codes', search, page],
    queryFn: () => adminFetch<LoginCodesPage>(`/admin/login-codes?search=${encodeURIComponent(search)}&page=${page}`),
    refetchInterval: 15000, // new codes appear without reload
    placeholderData: keepPreviousData,
  });
}
