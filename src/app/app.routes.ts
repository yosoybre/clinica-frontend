import { Routes } from '@angular/router';
import { LoginPageComponent } from './auth/pages/login-page/login-page.component';
import { DashboardLayoutComponent } from './dashboard/layouts/dashboard-layout/dashboard-layout.component';
import { DashboardHomePageComponent } from './dashboard/pages/dashboard-home-page/dashboard-home-page.component';
import { noAuthGuard } from './core/guards/no-auth.guard';
import { authGuard } from './core/guards/auth.guard';
import { DashboardPeoplePageComponent } from './dashboard-people/pages/dashboard-people-page/dashboard-people-page.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginPageComponent,
    canActivate: [noAuthGuard],
  },
  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        component: DashboardHomePageComponent,
        data: { breadcrumb: 'Inicio' }
      },
      {
        path: 'people',
        component: DashboardPeoplePageComponent,
        data: { breadcrumb: 'Personas' }
      },
    ],
  },
];
