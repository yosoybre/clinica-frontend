// auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.token; // Obtén el token desde el servicio

  if (token) {
    return true; // Permite el acceso si el token está presente
  } else {
    router.navigate(['/login']); // Redirige al login si no hay token
    return false;
  }
};
