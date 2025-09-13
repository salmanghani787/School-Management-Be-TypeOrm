import {SetMetadata} from '@nestjs/common';
import {UserRole} from '../../shared-entities-and-services/user-entity';

// Key used to store roles in route metadata
export const ROLES_KEY = 'roles';

// Decorator to attach roles to a route
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
