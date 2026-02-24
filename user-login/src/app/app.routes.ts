import { Routes } from '@angular/router';
import { AppLayoutComponent } from './layouts/app-layout/app-layout';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
   {
      path: '',
      component: AuthLayoutComponent,
      children: [
         {
            path: 'login',
            loadComponent: () => 
               import('./pages/login/login')
            .then(m => m.LoginComponent)   
         }
      ]
   },
   {
      path: '',
      component: AppLayoutComponent,
      canActivate: [authGuard],
      children: [
         {
            path: 'dashboard',
            loadComponent: () => 
               import('./pages/dashboard/dashboard')
            .then(m => m.DashboardComponent)   
         }
      ]
   },
   {path: '**', redirectTo: 'login'}
];
