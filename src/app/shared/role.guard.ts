import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const roleGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // Buscamos el usuario logueado en la sesión
  const loggedUserRaw = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');

  if (loggedUserRaw) {
    const user = JSON.parse(loggedUserRaw);
    const userRole = (user.role || 'Operador').toLowerCase();

    // Si es Administrador o Admin, lo dejamos pasar libremente
    if (userRole === 'administrador' || userRole === 'admin') {
      return true; 
    }
  }

  // Si intenta entrar un Operador a una URL restringida:
  alert('Acceso denegado: No tiene permisos de Administrador para ver este módulo.');
  
  // Lo redirigimos a la pantalla segura del formulario de raciones
  router.navigate(['/dashboard/register']);
  return false; 
};