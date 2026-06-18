import {
    Injectable,
    CanActivate,
    ExecutionContext,
    ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class MultiTenantGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const user = request.user;

        if (!user) return false;

        // Admin role bypass
        if (user.role === 'admin') return true;

        const schoolId = request.params.schoolId || request.query.schoolId || request.body.schoolId;

        if (schoolId && user.schoolId !== schoolId) {
            throw new ForbiddenException('Access Denied: You do not belong to this school.');
        }

        return true;
    }
}
