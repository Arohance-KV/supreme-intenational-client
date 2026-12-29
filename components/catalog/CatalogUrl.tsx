'use client';

import { createContext, useContext, useEffect, useMemo, useOptimistic, useRef, useTransition, type ReactNode } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { queryString, settle } from '@/lib/catalogParams';

interface CatalogUrl {
  // The filters the page is showing or about to show: the URL being navigated to while a
  // filter change is in flight, the committed URL otherwise.
  params: URLSearchParams;
  // True while the server is rendering the results for a filter change.
  pending: boolean;
  // Apply a change to the current filters and navigate to the result.
  update: (mutate: (p: URLSearchParams) => void) => void;
  // Navigate to an exact query (Clear all).
  replace: (qs: string) => void;
}

const Ctx = createContext<CatalogUrl | null>(null);

// One source of truth for the results view's filters. Without it each control rebuilt the
// URL from the last *committed* URL, so a second click during a slow navigation undid the
// first, and checkboxes, chips and results could disagree. Here every control reads the
// optimistic URL, and back-to-back changes build on each other.
export function CatalogUrlProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const committed = useSearchParams().toString();
  const [optimistic, setOptimistic] = useOptimistic(committed);
  const [pending, startTransition] = useTransition();
  // Latest URL asked for. Read only in event handlers, which can fire before the optimistic
  // value has re-rendered.
  const latest = useRef<string | null>(null);
  useEffect(() => {
    if (!pending) latest.current = null;
  }, [pending]);

  const value = useMemo<CatalogUrl>(() => {
    const go = (qs: string) => {
      latest.current = qs;
      startTransition(() => {
        setOptimistic(qs);
        router.push('/products?' + qs);
      });
    };
    return {
      params: new URLSearchParams(optimistic),
      pending,
      update: (mutate) => {
        const p = new URLSearchParams(latest.current ?? optimistic);
        mutate(p);
        settle(p);
        go(queryString(p));
      },
      replace: go,
    };
  }, [optimistic, pending, router, setOptimistic]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCatalogUrl(): CatalogUrl {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useCatalogUrl must be used inside <CatalogUrlProvider>');
  return ctx;
}

// For components that also render outside the results view (the search box): null there.
export function useOptionalCatalogUrl(): CatalogUrl | null {
  return useContext(Ctx);
}

// For components that also render outside the results view (the results grid).
export function useCatalogPending(): boolean {
  return useContext(Ctx)?.pending ?? false;
}
