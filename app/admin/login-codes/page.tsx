'use client';

import { useState } from 'react';
import { useAdminLoginCodes, type LoginCodeRow } from '@/lib/admin/loginCodes';

const GLASS = 'border border-white/80 bg-white/90 shadow-[0_10px_30px_rgba(34,36,90,.07)]';

const STATUS_CHIP: Record<LoginCodeRow['status'], string> = {
  valid: 'bg-[rgba(31,170,107,.12)] text-[#1a8f5a]',
  verified: 'bg-[rgba(37,99,235,.10)] text-[#2563eb]',
  used: 'bg-black/[.06] text-muted',
  expired: 'bg-black/[.06] text-muted',
  locked: 'bg-red-50 text-red-700',
};

function fmtSent(iso: string): string {
  try {
    const d = new Date(iso);
    return `${d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}, ${d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`;
  } catch { return '—'; }
}

export default function AdminLoginCodesPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const { data, isPending, isError } = useAdminLoginCodes({ search: search.trim(), page });
  const items = data?.items ?? [];
  const pages = data?.pagination.pages ?? 1;

  return (
    <main className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink">Login Codes</h1>
        <p className="mt-1 text-sm text-slate">Recent email verification codes. Treat as sensitive: a valid code opens the account.</p>
      </div>

      <input
        type="search"
        value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        placeholder="Search by email (starts with)"
        className="w-full max-w-sm rounded-xl border border-line bg-white px-4 py-2.5 text-sm outline-none"
      />

      {isError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">Failed to load login codes. (Only a Super Admin can view this page.)</div>
      ) : isPending ? (
        <div className={`rounded-2xl p-4 ${GLASS}`}>
          {Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-12 rounded-lg animate-pulse bg-black/[.04] mb-2" />)}
        </div>
      ) : !items.length ? (
        <div className={`rounded-2xl p-10 text-center ${GLASS}`}><p className="text-sm text-muted">No login codes found.</p></div>
      ) : (
        <div className={`overflow-hidden md:max-lg:overflow-x-auto rounded-2xl ${GLASS}`}>
          <table className="w-full text-sm md:max-lg:[&_td]:px-3 md:max-lg:[&_th]:px-3">
            <thead>
              <tr className="border-b border-line text-left text-xs font-semibold uppercase tracking-wide text-slate">
                <th className="px-5 py-3">Sent</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Portal</th>
                <th className="px-5 py-3">Purpose</th>
                <th className="px-5 py-3">Code</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {items.map((r) => (
                <tr key={r._id} className="border-b border-line/60 last:border-0">
                  <td className="px-5 py-3 text-muted whitespace-nowrap">{fmtSent(r.createdAt)}</td>
                  <td className="px-5 py-3 font-semibold text-ink">{r.email}</td>
                  <td className="px-5 py-3 text-slate capitalize">{r.portal}</td>
                  <td className="px-5 py-3 text-slate capitalize">{r.purpose}</td>
                  <td className="px-5 py-3 font-mono text-lg font-bold tracking-widest text-ink">{r.code}</td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${STATUS_CHIP[r.status]}`}>{r.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pages > 1 && (
        <div className="flex items-center justify-end gap-3 text-sm">
          <button onClick={() => setPage((p) => p - 1)} disabled={page <= 1} className="rounded-lg px-3 py-1.5 text-indigo disabled:opacity-40">Prev</button>
          <span className="text-slate">Page {page} of {pages}</span>
          <button onClick={() => setPage((p) => p + 1)} disabled={page >= pages} className="rounded-lg px-3 py-1.5 text-indigo disabled:opacity-40">Next</button>
        </div>
      )}
    </main>
  );
}
