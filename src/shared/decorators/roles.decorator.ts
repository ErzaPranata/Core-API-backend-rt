import { SetMetadata } from '@nestjs/common';
import { Role } from '@prisma/client';

export const ROLES_KEY = 'roles';
// Decorator untuk menentukan role apa saja yang boleh mengakses endpoint
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);