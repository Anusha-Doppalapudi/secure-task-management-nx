import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  private logPath = path.join(process.cwd(), 'apps', 'api', 'audit.log');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const start = Date.now();
    return next.handle().pipe(
      tap(() => {
        const user = req.user ? `${req.user.email}#${req.user.id}` : 'anonymous';
        const line = `[${new Date().toISOString()}] ${user} ${req.method} ${req.url} ${Date.now()-start}ms\n`;
        fs.appendFileSync(this.logPath, line);
        // Also echo to console for simplicity
        console.log(line.trim());
      })
    );
  }
}
