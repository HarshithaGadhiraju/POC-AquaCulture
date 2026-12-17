import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent) },
  { path: 'home', loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent), canActivate: [authGuard] },
  { path: 'fish-tanks', loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent), canActivate: [authGuard] },
  { path: 'feed', loadComponent: () => import('./pages/feed/feed').then(m => m.FeedComponent), canActivate: [authGuard] },
  { path: 'tank/:id', loadComponent: () => import('./pages/tank-details/tank-details').then(m => m.TankDetailsComponent), canActivate: [authGuard] },
  { path: 'dashboard', redirectTo: 'fish-tanks', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' },
];
