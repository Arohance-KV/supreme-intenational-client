// Client-side mirror of the server's section segregation (adminSectionAccess.middleware.ts).
// The server enforces access; this only decides what to show and where to land a user.

export type Role = 'sales' | 'marketing' | 'finance' | 'admin' | 'backend' | 'superAdmin';

// General operators see everything.
const SEES_ALL: Role[] = ['admin', 'superAdmin'];

// Admin/security sections the read-only BACKEND team may not view (mirror of the server's
// BACKEND_DENIED in adminSectionAccess.middleware.ts).
const BACKEND_DENIED = ['/admin/users', '/admin/points-proposals', '/admin/assignments', '/admin/generate', '/admin/careers', '/admin/approvals', '/admin/login-codes'];

// Which roles may open each admin path. Anything not listed is general-operator only.
// Paths use startsWith matching so sub-routes inherit their section's access.
const ACCESS: { prefix: string; roles: Role[] }[] = [
  { prefix: '/admin/quotations', roles: ['sales'] },
  { prefix: '/admin/enquiries', roles: ['sales'] }, // includes the "merch enquiries" tab
  { prefix: '/admin/leads', roles: ['sales'] },
  { prefix: '/admin/customers', roles: ['sales'] }, // scoped in the service to assigned users/companies

  { prefix: '/admin/clients', roles: ['marketing'] },
  { prefix: '/admin/case-studies', roles: ['marketing'] },
  { prefix: '/admin/blogs', roles: ['marketing'] },
  { prefix: '/admin/marketing', roles: ['marketing'] },
  { prefix: '/admin/users', roles: [] }, // superAdmin only
  { prefix: '/admin/points-proposals', roles: [] }, // superAdmin only: points pool top-up queue
  { prefix: '/admin/assignments', roles: [] }, // superAdmin only: Q&E assignment
  { prefix: '/admin/careers', roles: [] }, // superAdmin only
  { prefix: '/admin/generate', roles: [] }, // superAdmin only: catalogue/quotation generator
  { prefix: '/admin/login-codes', roles: [] }, // superAdmin only: OTP codes open any account
  { prefix: '/admin/settings', roles: ['sales', 'marketing', 'finance'] }, // own profile: everyone
];

export function canAccess(role: Role | undefined, path: string): boolean {
  if (!role) return false;
  // Login codes open any account, so even general admins are shut out.
  if (path === '/admin/login-codes' || path.startsWith('/admin/login-codes/')) return role === 'superAdmin';
  if (SEES_ALL.includes(role)) return true;
  // Backend team: view everything except the admin/security sections (read-only is
  // enforced server-side; this only decides nav visibility).
  if (role === 'backend') return !BACKEND_DENIED.some((p) => path === p || path.startsWith(p + '/'));
  const match = ACCESS.find((a) => path === a.prefix || path.startsWith(a.prefix + '/'));
  // Unmatched section (orders, catalog, sellers, dashboard, …) is general-operator only.
  return match ? match.roles.includes(role) : false;
}

// First page a role should land on after login.
export function homeFor(role: Role | undefined): string {
  switch (role) {
    case 'sales': return '/admin/quotations';
    case 'marketing': return '/admin/clients';
    case 'finance': return '/admin/settings';
    default: return '/admin'; // admin / backend / superAdmin
  }
}

export const ROLE_LABEL: Record<Role, string> = {
  sales: 'Sales',
  marketing: 'Marketing',
  finance: 'Finance',
  admin: 'Admin',
  backend: 'Backend Team',
  superAdmin: 'Super Admin',
};
