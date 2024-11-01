import { Routes } from '@angular/router';
import { LoginPageComponent } from './auth/pages/login-page/login-page.component';
import { DashboardLayoutComponent } from './dashboard/layouts/dashboard-layout/dashboard-layout.component';
import { DashboardHomePageComponent } from './dashboard/pages/dashboard-home-page/dashboard-home-page.component';
import { noAuthGuard } from './core/guards/no-auth.guard';
import { authGuard } from './core/guards/auth.guard';
import { DashboardPeoplePageComponent } from './dashboard-people/pages/dashboard-people-page/dashboard-people-page.component';
import { Role } from './core/enums/role.enum';
import { DashboardPeopleCreatePageComponent } from './dashboard-people/pages/dashboard-people-create-page/dashboard-people-create-page.component';
import { DashboardPersonDetailComponent } from './dashboard-people/pages/dashboard-person-detail/dashboard-person-detail.component';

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
        data: { breadcrumb: 'Inicio' },
      },
      {
        path: 'people',
        data: { breadcrumb: 'Personas', roles: [] },
        children: [
          /** ALL PEOPLE */
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full',
          },
          {
            path: 'list',
            component: DashboardPeoplePageComponent,
            data: { breadcrumb: 'Lista' },
          },
          {
            path: 'create',
            component: DashboardPeopleCreatePageComponent,
            data: { breadcrumb: 'Nueva Persona' },
          },
          {
            path: 'detail/:id',
            component: DashboardPersonDetailComponent,
            data: { breadcrumb: 'Detalle de Persona' },
          },
          /** ALL PEOPLE ENDS */
          {
            path: 'users',
            data: { breadcrumb: 'Usuarios', roles: [Role.User] },
            children: [
              {
                path: '',
                redirectTo: 'list',
                pathMatch: 'full',
              },
              {
                path: 'list',
                component: DashboardPeoplePageComponent,
                data: { breadcrumb: 'Lista' },
              },
              {
                path: 'create',
                component: DashboardPeopleCreatePageComponent,
                data: { breadcrumb: 'Nuevo Usuario' },
              },
            ],
          },
          {
            path: 'patients',
            data: { breadcrumb: 'Pacientes', roles: [Role.Patient] },
            children: [
              {
                path: '',
                redirectTo: 'list',
                pathMatch: 'full',
              },
              {
                path: 'list',
                component: DashboardPeoplePageComponent,
                data: { breadcrumb: 'Lista' },
              },
              {
                path: 'create',
                component: DashboardPeopleCreatePageComponent,
                data: { breadcrumb: 'Nuevo Paciente' },
              },
            ],
          },
          {
            path: 'doctors',
            data: { breadcrumb: 'Médicos', roles: [Role.Doctor] },
            children: [
              {
                path: '',
                redirectTo: 'list',
                pathMatch: 'full',
              },
              {
                path: 'list',
                component: DashboardPeoplePageComponent,
                data: { breadcrumb: 'Lista' },
              },
              {
                path: 'create',
                component: DashboardPeopleCreatePageComponent,
                data: { breadcrumb: 'Nuevo Médico' },
              },
            ],
          },
          {
            path: 'nurses',
            data: { breadcrumb: 'Enfermeros/as', roles: [Role.Nurse] },
            children: [
              {
                path: '',
                redirectTo: 'list',
                pathMatch: 'full',
              },
              {
                path: 'list',
                component: DashboardPeoplePageComponent,
                data: { breadcrumb: 'Lista' },
              },
              {
                path: 'create',
                component: DashboardPeopleCreatePageComponent,
                data: { breadcrumb: 'Nuevo/a Enfermero/a' },
              },
            ],
          },
          {
            path: 'receptionists',
            data: { breadcrumb: 'Recepcionistas', roles: [Role.Receptionist] },
            children: [
              {
                path: '',
                redirectTo: 'list',
                pathMatch: 'full',
              },
              {
                path: 'list',
                component: DashboardPeoplePageComponent,
                data: { breadcrumb: 'Lista' },
              },
              {
                path: 'create',
                component: DashboardPeopleCreatePageComponent,
                data: { breadcrumb: 'Nuevo Recepcionista' },
              },
            ],
          },
        ],
      },
    ],
  },
];
