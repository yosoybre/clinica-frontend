import { Routes } from '@angular/router';
import { LoginPageComponent } from './auth/pages/login-page/login-page.component';
import { DashboardLayoutComponent } from './dashboard/layouts/dashboard-layout/dashboard-layout.component';
import { DashboardPeoplePageComponent } from './dashboard/pages/dashboard-people-page/dashboard-people-page.component';
import { DashboardHomePageComponent } from './dashboard/pages/dashboard-home-page/dashboard-home-page.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginPageComponent,
  },
  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        component: DashboardHomePageComponent,
      },
      {
        path: 'people',
        component: DashboardPeoplePageComponent,
      },
    ],
  },
];
