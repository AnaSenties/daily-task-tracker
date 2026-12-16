import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

/**
 * Application routes.
 * Uses lazy loading (loadComponent) to download feature components on demand
 * and protects the dashboard with a functional auth guard.
 */
export const routes: Routes = [
  {
    /** Public login route, loaded lazily. */
    path: 'login',
    loadComponent: () =>
      import('./presentation/login/login.component')
        .then(module => module.LoginComponent)
  },
  {
    /** Private dashboard route, loaded lazily and protected by authGuard. */
    path: 'dashboard',
    loadComponent: () =>
      import('./presentation/dashboard/dashboard.component')
        .then(module => module.DashboardComponent),
    canActivate: [authGuard]
  },
  {
    /** Default route: redirect to dashboard (guard will handle unauthenticated users). */
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    /** Wildcard route: fallback to dashboard for unknown paths. */
    path: '**',
    redirectTo: 'dashboard'
  }
];
