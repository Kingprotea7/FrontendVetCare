import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('usuarioId');

  if (token) {
    return true; // Permite acceder a rutas privadas
  } else {
    router.navigate(['/login']); // Si no hay token, va al login
    return false;
  }
};
