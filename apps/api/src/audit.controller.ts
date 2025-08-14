import { Controller, Get, UseGuards } from '@nestjs/common';
import { RequirePermission } from '@stm/auth';
import { RbacGuard } from '@stm/auth';
import { AuthGuard } from '@nestjs/passport';
import * as fs from 'fs';
import * as path from 'path';

@Controller('audit-log')
@UseGuards(AuthGuard('jwt'), RbacGuard)
export class AuditController {
  @Get()
  @RequirePermission('audit:read')
  get() {
    const p = path.join(process.cwd(), 'apps', 'api', 'audit.log');
    if (!fs.existsSync(p)) return '';
    return fs.readFileSync(p, 'utf8');
  }
}
