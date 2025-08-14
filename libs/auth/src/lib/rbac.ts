import { CanActivate, ExecutionContext, Injectable, ForbiddenException, Reflector } from '@nestjs/common';
import { PERMISSION_KEY } from './decorators';
import { PERMISSIONS, Role } from '@stm/data';

@Injectable()
export class RbacGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.get<string>(PERMISSION_KEY, context.getHandler());
    const req = context.switchToHttp().getRequest();
    const user = req.user as { role: Role, orgId: number };

    if (!required) return true;
    if (!user) throw new ForbiddenException('Unauthenticated');

    const allowedRoles = (PERMISSIONS as any)[required] as Role[] | undefined;
    if (!allowedRoles) throw new ForbiddenException('Unknown permission');

    // Basic role check
    const roleOk = allowedRoles.includes(user.role);
    if (!roleOk) throw new ForbiddenException('Insufficient role');

    // Org scoping: if request has params.orgId or body.orgId, ensure match
    const targetOrgId = req.params?.orgId || req.body?.orgId || req.query?.orgId;
    if (targetOrgId && Number(targetOrgId) !== user.orgId) {
      throw new ForbiddenException('Cross-organization access is not allowed');
    }

    return true;
  }
}
