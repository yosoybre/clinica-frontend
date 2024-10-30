// no-auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';

export const noAuthGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.token; // Obtén el token desde el servicio

  if (!token) {
    return true; // Permite el acceso si NO hay token
  } else {
    router.navigate(['/dashboard']); // Redirige al dashboard si hay token
    return false;
  }
};
