import { Routes } from '@angular/router';
import { roleGuard } from './shared/role.guard';

export const routes: Routes = [
  // 1. Redirección inicial al Login
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  
  // 2. Ruta de la pantalla de Login
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  
  // 3. Rutas del Dashboard (Bajo el Layout Principal del Menú Lateral)
  {
    path: 'dashboard',
    loadComponent: () => import('./shared/components/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      {
        path: '',
        redirectTo: 'general', // Redirige por defecto al panel principal al entrar al dashboard
        pathMatch: 'full'
      },
      
      // 🏠 Dashboard General
      {
        path: 'general',
        loadComponent: () => import('./features/dashboard-general/dashboard-general.component').then(m => m.DashboardGeneralComponent),
        canActivate: [roleGuard]
      },
      
      // 📝 Registrar Raciones
      {
        path: 'register',
        loadComponent: () => import('./features/rations/ration-register/ration-register.component').then(m => m.RationRegisterComponent)
      },
      
      // 📋 Historial Diario
      {
        path: 'history',
        loadComponent: () => import('./features/rations/ration-history/ration-history.component').then(m => m.RationHistoryComponent)
      },
      
      // 📈 Análisis y Reportes
      {
        path: 'reports',
        loadComponent: () => import('./features/dashboard-reports/dashboard-reports').then(m => m.DashboardReportsComponent),
        canActivate: [roleGuard]
      },
      // 👥 Gestión de Usuarios
      {
        path: 'users',
        loadComponent: () => import('./features/user-management/user-management.component').then(m => m.UserManagementComponent),
        canActivate: [roleGuard]
      }
    ]
  },
  
  // 4. Comodín por si escriben cualquier otra ruta rota
  {
    path: '**',
    redirectTo: 'login'
  }
];