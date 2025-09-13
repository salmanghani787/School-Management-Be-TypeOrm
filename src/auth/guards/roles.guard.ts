import {Injectable, CanActivate, ExecutionContext} from '@nestjs/common';
import {Reflector} from '@nestjs/core';

import {UserRole} from '../../shared-entities-and-services/user-entity';
import {ROLES_KEY} from "../decorators/roles.decorators";

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) {
    }

    canActivate(context: ExecutionContext): boolean {
        // Get allowed roles from route metadata
        const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (!requiredRoles) {
            return true; // No roles defined → allow access
        }

        const {user} = context.switchToHttp().getRequest();
        return requiredRoles.includes(user.role); // check if user's role is allowed
    }
}
