// role.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Role } from '../../core/enums/role.enum';

export const roleGuard: CanActivateFn = (route) => {
  const allowedRoles = route.data['allowedRoles'] as string[];
  const authService = inject(AuthService);
  const router = inject(Router);

  const hasAccess = authService.validateSessionRole(allowedRoles as Role[]);

  if (!hasAccess) {
    // TODO
    router.navigate(['/dashboard/access-denied']);
    return false;
  }
  return true;
};
