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
import { DashboardProductsPageComponent } from './dashboard-products/pages/dashboard-products-page/dashboard-products-page.component';
import { DashboardProductsCreatePageComponent } from './dashboard-products/pages/dashboard-products-create-page/dashboard-products-create-page.component';
import { DashboardProductsDetailPageComponent } from './dashboard-products/pages/dashboard-products-detail-page/dashboard-products-detail-page.component';
import { DashboardInventoryPageComponent } from './dashboard-inventory/pages/dashboard-inventory-page/dashboard-inventory-page.component';
import { DashboardOrdersPageComponent } from './dashboard-orders/page/dashboard-orders-page/dashboard-orders-page.component';
import { DashboardOrdersCreatePageComponent } from './dashboard-orders/page/dashboard-orders-create-page/dashboard-orders-create-page.component';
import { DashboardOrdersDetailPageComponent } from './dashboard-orders/page/dashboard-orders-detail-page/dashboard-orders-detail-page.component';
import { DashboardOrdersEditPageComponent } from './dashboard-orders/page/dashboard-orders-edit-page/dashboard-orders-edit-page.component';
import { DashboardLabAnalysisPageComponent } from './dashboard-lab-analysis/pages/dashboard-lab-analysis-page/dashboard-lab-analysis-page.component';
import { DashboardLabAnalysisCreatePageComponent } from './dashboard-lab-analysis/pages/dashboard-lab-analysis-create-page/dashboard-lab-analysis-create-page.component';
import { DashboardLabAnalysisDetailPageComponent } from './dashboard-lab-analysis/pages/dashboard-lab-analysis-detail-page/dashboard-lab-analysis-detail-page.component';
import { DashboardAccessDeniedComponent } from './dashboard/pages/dashboard-access-denied/dashboard-access-denied.component';
import { DashboardSaleListPageComponent } from './dashboard-sales/pages/dashboard-sale-list-page/dashboard-sale-list-page.component';
import { DashboardSaleCreatePageComponent } from './dashboard-sales/pages/dashboard-sale-create-page/dashboard-sale-create-page.component';
import { DashboardSaleDetailPageComponent } from './dashboard-sales/pages/dashboard-sale-detail-page/dashboard-sale-detail-page.component';
import { DashboardOrdersEditCompletedPageComponent } from './dashboard-orders/page/dashboard-orders-edit-completed-page/dashboard-orders-edit-completed-page.component';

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
        path: 'access-denied',
        component: DashboardAccessDeniedComponent,
        data: { breadcrumb: 'Acceso denegado' },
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
              allowedRoles: [Role.Admin, Role.Nurse, Role.Receptionist],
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
                data: {
                  breadcrumb: 'Lista',
                  allowedRoles: [Role.Admin, Role.Receptionist, Role.Nurse],
                },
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
          {
            path: 'cashiers',
            data: {
              breadcrumb: 'Cajeros/as',
              roles: [Role.Cashier],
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
                  breadcrumb: 'Nuevo Cajero/a',
                  allowedRoles: [Role.Admin],
                },
                canActivate: [roleGuard],
              },
            ],
          },
          {
            path: 'ceucondi',
            data: {
              breadcrumb: 'CEUCONDI',
              roles: [Role.CEUCONDI],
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
                  breadcrumb: 'Nuevo Cajero/a',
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
            data: {
              breadcrumb: 'Lista',
              allowedRoles: [Role.Admin, Role.Nurse],
            },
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
              allowedRoles: [Role.Admin, Role.Nurse],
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
            data: {
              breadcrumb: 'Lista',
              allowedRoles: [Role.Admin, Role.Nurse, Role.Receptionist],
            },
            canActivate: [roleGuard],
          },
          {
            path: 'create',
            component: DashboardAdmissionCreatePageComponent,
            data: {
              breadcrumb: 'Nueva Admisión',
              allowedRoles: [Role.Admin, Role.Receptionist],
            },
            canActivate: [roleGuard],
          },
          {
            path: ':id/detail',
            component: DashboardAdmissionDetailPageComponent,
            data: {
              breadcrumb: 'Detalle de Admisión',
              allowedRoles: [Role.Admin, Role.Nurse, Role.Receptionist],
            },
            canActivate: [roleGuard],
          },
        ],
      },
      {
        path: 'products',
        data: { breadcrumb: 'Productos / Medicamentos' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full',
          },
          {
            path: 'list',
            component: DashboardProductsPageComponent,
            data: { breadcrumb: 'Lista', allowedRoles: [Role.Admin] },
            canActivate: [roleGuard],
          },
          {
            path: 'create',
            component: DashboardProductsCreatePageComponent,
            data: {
              breadcrumb: 'Nuevo Producto / Medicamento',
              allowedRoles: [Role.Admin],
            },
            canActivate: [roleGuard],
          },
          {
            path: ':id/detail',
            component: DashboardProductsDetailPageComponent,
            data: {
              breadcrumb: 'Detalle de Producto / Medicamento',
              allowedRoles: [Role.Admin],
            },
            canActivate: [roleGuard],
          },
        ],
      },
      {
        path: 'inventory',
        data: { breadcrumb: 'Inventario' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full',
          },
          {
            path: 'list',
            component: DashboardInventoryPageComponent,
            data: { breadcrumb: 'Lista', allowedRoles: [Role.Admin] },
            canActivate: [roleGuard],
          },
        ],
      },
      {
        path: 'orders',
        data: { breadcrumb: 'Órdenes / Peticiones' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full',
          },
          {
            path: 'list',
            component: DashboardOrdersPageComponent,
            data: {
              breadcrumb: 'Lista',
              allowedRoles: [Role.Admin, Role.Nurse, Role.CEUCONDI],
            },
            canActivate: [roleGuard],
          },
          {
            path: 'create',
            component: DashboardOrdersCreatePageComponent,
            data: {
              breadcrumb: 'Nueva Orden / Petición',
              allowedRoles: [Role.Admin, Role.Nurse],
            },
            canActivate: [roleGuard],
          },
          {
            path: ':id/detail',
            component: DashboardOrdersDetailPageComponent,
            data: {
              breadcrumb: 'Detalle de Orden / Petición',
              allowedRoles: [Role.Admin, Role.Nurse, Role.CEUCONDI],
            },
            canActivate: [roleGuard],
          },
          {
            path: ':id/edit',
            component: DashboardOrdersEditPageComponent,
            data: {
              breadcrumb: 'Editar Orden / Petición',
              allowedRoles: [Role.Admin, Role.Nurse],
            },
            canActivate: [roleGuard],
          },
          {
            path: ':id/edit-completed',
            component: DashboardOrdersEditCompletedPageComponent,
            data: {
              breadcrumb: 'Editar Orden / Petición Completada',
              allowedRoles: [Role.Admin],
            },
            canActivate: [roleGuard],
          },
        ],
      },
      {
        path: 'laboratory',
        data: { breadcrumb: 'Análisis de Laboratorio' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full',
          },
          {
            path: 'list',
            component: DashboardLabAnalysisPageComponent,
            data: { breadcrumb: 'Lista', allowedRoles: [Role.Admin] },
            canActivate: [roleGuard],
          },
          {
            path: 'create',
            component: DashboardLabAnalysisCreatePageComponent,
            data: {
              breadcrumb: 'Nuevo Análisis',
              allowedRoles: [Role.Admin],
            },
            canActivate: [roleGuard],
          },
          {
            path: ':id/detail',
            component: DashboardLabAnalysisDetailPageComponent,
            data: {
              breadcrumb: 'Detalle de Análisis',
              allowedRoles: [Role.Admin],
            },
            canActivate: [roleGuard],
          },
        ],
      },
      {
        path: 'sales',
        data: { breadcrumb: 'Ventas / Cobros' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full',
          },
          {
            path: 'list',
            component: DashboardSaleListPageComponent,
            data: {
              breadcrumb: 'Lista',
              allowedRoles: [Role.Admin, Role.Cashier],
            },
            canActivate: [roleGuard],
          },
          {
            path: 'create',
            component: DashboardSaleCreatePageComponent,
            data: {
              breadcrumb: 'Nuevo Cobro',
              allowedRoles: [Role.Admin, Role.Cashier],
            },
            canActivate: [roleGuard],
          },
          {
            path: ':id/detail',
            component: DashboardSaleDetailPageComponent,
            data: {
              breadcrumb: 'Detalle de Venta / Cobro',
              allowedRoles: [Role.Admin, Role.Cashier],
            },
            canActivate: [roleGuard],
          },
        ],
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard/access-denied' },
];
