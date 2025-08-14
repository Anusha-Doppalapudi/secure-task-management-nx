import { RbacGuard } from './rbac';
import { Reflector } from '@nestjs/core';
import { PERMISSION_KEY } from './decorators';

function contextFactory(permission: string, user: any, req: any = {}) {
  const reflector = new Reflector();
  const guard = new RbacGuard(reflector);
  (reflector as any).get = (key: string) => key === PERMISSION_KEY ? permission : undefined;

  const ctx: any = {
    switchToHttp: () => ({
      getRequest: () => ({ user, ...req })
    }),
    getHandler: () => ({})
  };
  return { guard, ctx };
}

describe('RBAC Guard', () => {
  it('allows when user role is sufficient', () => {
    const { guard, ctx } = contextFactory('task:create', { role: 'Admin', orgId: 1 });
    expect(guard.canActivate(ctx as any)).toBe(true);
  });

  it('blocks when role insufficient', () => {
    const { guard, ctx } = contextFactory('task:delete', { role: 'Viewer', orgId: 1 });
    expect(() => guard.canActivate(ctx as any)).toThrow();
  });

  it('blocks cross-org access when orgId specified', () => {
    const { guard, ctx } = contextFactory('task:update', { role: 'Owner', orgId: 1 }, { params: { orgId: 2 } });
    expect(() => guard.canActivate(ctx as any)).toThrow();
  });
});
