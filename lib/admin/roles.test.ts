import { canAccess } from './roles';

describe('canAccess /admin/login-codes (super admin only)', () => {
  it('allows superAdmin', () => expect(canAccess('superAdmin', '/admin/login-codes')).toBe(true));
  it.each(['admin', 'backend', 'sales'] as const)('denies %s', (r) => {
    expect(canAccess(r, '/admin/login-codes')).toBe(false);
  });
});
