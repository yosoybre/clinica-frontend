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
import { DashboardRoomPageComponent } from './dashboard-rooms/pages/dashboard-room-page/dashboard-room-page.component';
import { DashboardRoomCreatePageComponent } from './dashboard-rooms/pages/dashboard-room-create-page/dashboard-room-create-page.component';
import { DashboardRoomDetailPageComponent } from './dashboard-rooms/pages/dashboard-room-detail-page/dashboard-room-detail-page.component';
import { DashboardAdmissionListPageComponent } from './dashboard-admissions/pages/dashboard-admission-list-page/dashboard-admission-list-page.component';
import { DashboardAdmissionCreatePageComponent } from './dashboard-admissions/pages/dashboard-admission-create-page/dashboard-admission-create-page.component';
import { DashboardAdmissionDetailPageComponent } from './dashboard-admissions/pages/dashboard-admission-detail-page/dashboard-admission-detail-page.component';
import { roleGuard } from './auth/guards/role.guard';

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
            data: { breadcrumb: 'Lista', allowedRoles: [Role.Admin] },
            canActivate: [roleGuard],
          },
          {
            path: 'create',
            component: DashboardPeopleCreatePageComponent,
            data: { breadcrumb: 'Nueva Persona', allowedRoles: [Role.Admin] },
            canActivate: [roleGuard],
          },
          {
            path: ':id/detail',
            component: DashboardPersonDetailComponent,
            data: {
              breadcrumb: 'Detalle de Persona',
              allowedRoles: [Role.Admin],
            },
            canActivate: [roleGuard],
          },
          /** ALL PEOPLE ENDS */
          {
            path: 'users',
            data: {
              breadcrumb: 'Usuarios',
              roles: [Role.User],
            },
            children: [
              {
                path: '',
                redirectTo: 'list',
                pathMatch: 'full',
              },
              {
                path: 'list',
                component: DashboardPeoplePageComponent,
                data: { breadcrumb: 'Lista', allowedRoles: [Role.Admin] },
                canActivate: [roleGuard],
              },
              {
                path: 'create',
                component: DashboardPeopleCreatePageComponent,
                data: {
                  breadcrumb: 'Nuevo Usuario',
                  allowedRoles: [Role.Admin],
                },
                canActivate: [roleGuard],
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
                data: { breadcrumb: 'Lista', allowedRoles: [Role.Admin, Role.Receptionist] },
                canActivate: [roleGuard],
              },
              {
                path: 'create',
                component: DashboardPeopleCreatePageComponent,
                data: {
                  breadcrumb: 'Nuevo Paciente',
                  allowedRoles: [Role.Admin, Role.Receptionist],
                },
                canActivate: [roleGuard],
              },
            ],
          },
          {
            path: 'doctors',
            data: {
              breadcrumb: 'Médicos',
              roles: [Role.Doctor],
            },
            children: [
              {
                path: '',
                redirectTo: 'list',
                pathMatch: 'full',
              },
              {
                path: 'list',
                component: DashboardPeoplePageComponent,
                data: { breadcrumb: 'Lista', allowedRoles: [Role.Admin] },
                canActivate: [roleGuard],
              },
              {
                path: 'create',
                component: DashboardPeopleCreatePageComponent,
                data: {
                  breadcrumb: 'Nuevo Médico',
                  allowedRoles: [Role.Admin],
                },
                canActivate: [roleGuard],
              },
            ],
          },
          {
            path: 'nurses',
            data: {
              breadcrumb: 'Enfermeros/as',
              roles: [Role.Nurse],
            },
            children: [
              {
                path: '',
                redirectTo: 'list',
                pathMatch: 'full',
              },
              {
                path: 'list',
                component: DashboardPeoplePageComponent,
                data: { breadcrumb: 'Lista', allowedRoles: [Role.Admin] },
                canActivate: [roleGuard],
              },
              {
                path: 'create',
                component: DashboardPeopleCreatePageComponent,
                data: {
                  breadcrumb: 'Nuevo/a Enfermero/a',
                  allowedRoles: [Role.Admin],
                },
                canActivate: [roleGuard],
              },
            ],
          },
          {
            path: 'receptionists',
            data: {
              breadcrumb: 'Recepcionistas',
              roles: [Role.Receptionist],
            },
            children: [
              {
                path: '',
                redirectTo: 'list',
                pathMatch: 'full',
              },
              {
                path: 'list',
                component: DashboardPeoplePageComponent,
                data: { breadcrumb: 'Lista', allowedRoles: [Role.Admin] },
                canActivate: [roleGuard],
              },
              {
                path: 'create',
                component: DashboardPeopleCreatePageComponent,
                data: {
                  breadcrumb: 'Nuevo Recepcionista',
                  allowedRoles: [Role.Admin],
                },
                canActivate: [roleGuard],
              },
            ],
          },
        ],
      },
      {
        path: 'rooms',
        data: { breadcrumb: 'Habitaciones' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full',
          },
          {
            path: 'list',
            component: DashboardRoomPageComponent,
            data: { breadcrumb: 'Lista', allowedRoles: [Role.Admin] },
            canActivate: [roleGuard],
          },
          {
            path: 'create',
            component: DashboardRoomCreatePageComponent,
            data: {
              breadcrumb: 'Nueva Habitación',
              allowedRoles: [Role.Admin],
            },
            canActivate: [roleGuard],
          },
          {
            path: ':id/detail',
            component: DashboardRoomDetailPageComponent,
            data: {
              breadcrumb: 'Detalle de Habitación',
              allowedRoles: [Role.Admin],
            },
            canActivate: [roleGuard],
          },
        ],
      },
      {
        path: 'admissions',
        data: { breadcrumb: 'Admisiones' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full',
          },
          {
            path: 'list',
            component: DashboardAdmissionListPageComponent,
            data: { breadcrumb: 'Lista', allowedRoles: [Role.Admin] },
            canActivate: [roleGuard],
          },
          {
            path: 'create',
            component: DashboardAdmissionCreatePageComponent,
            data: { breadcrumb: 'Nueva Admisión', allowedRoles: [Role.Admin] },
            canActivate: [roleGuard],
          },
          {
            path: ':id/detail',
            component: DashboardAdmissionDetailPageComponent,
            data: {
              breadcrumb: 'Detalle de Admisión',
              allowedRoles: [Role.Admin],
            },
            canActivate: [roleGuard],
          },
        ],
      },
    ],
  },
];
