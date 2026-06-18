import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Observable } from 'rxjs';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  // You can add custom logic here if needed
  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    // Add any additional checks here
    return super.canActivate(context);
  }
}