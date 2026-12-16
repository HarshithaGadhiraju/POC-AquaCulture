import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent) },
  { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent), canActivate: [authGuard] },
  { path: 'tank/:id', loadComponent: () => import('./pages/tank-details/tank-details').then(m => m.TankDetailsComponent), canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' },
];
