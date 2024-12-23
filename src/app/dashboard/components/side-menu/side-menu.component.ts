import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import { Role } from '../../../core/enums/role.enum';
import { MatTooltipModule } from '@angular/material/tooltip';

interface MenuItem {
  title: string;
  icon: string;
  subItems?: MenuItem[];
  expanded?: boolean;
  path: string;
  queryParams?: { [key: string]: any };
  hide?: boolean;
}

@Component({
  selector: 'app-side-menu',
  standalone: true,
  imports: [
    CommonModule,
    MatListModule,
    MatIconModule,
    RouterModule,
    MatButtonModule,
    MatTooltipModule,
  ],
  templateUrl: './side-menu.component.html',
  styleUrl: './side-menu.component.scss',
})
export class SideMenuComponent {
  menuItems: MenuItem[] = [
    {
      title: 'Inicio',
      icon: 'home',
      path: 'home',
    },
    {
      title: 'Personas',
      icon: 'supervisor_account',
      path: 'people',
      hide: !this.authService.validateSessionRole([
        Role.Admin,
        Role.Nurse,
        Role.Receptionist,
      ]),
      expanded: this.router.url.includes('people'),
      subItems: [
        {
          title: 'Ver Todos',
          icon: 'groups',
          path: 'list',
          hide: !this.authService.validateSessionRole([Role.Admin]),
        },
        {
          title: 'Usuarios',
          icon: 'manage_accounts',
          path: 'users',
          hide: !this.authService.validateSessionRole([Role.Admin]),
        },
        {
          title: 'Pacientes',
          icon: 'personal_injury',
          path: 'patients',
          hide: !this.authService.validateSessionRole([
            Role.Admin,
            Role.Nurse,
            Role.Receptionist,
          ]),
        },
        {
          title: 'Médicos',
          icon: 'medication',
          path: 'doctors',
          hide: !this.authService.validateSessionRole([Role.Admin]),
        },
        {
          title: 'Enfermeros/as',
          icon: 'face_4',
          path: 'nurses',
          hide: !this.authService.validateSessionRole([Role.Admin]),
        },
        {
          title: 'Recepcionistas',
          icon: 'person_apron',
          path: 'receptionists',
          hide: !this.authService.validateSessionRole([Role.Admin]),
        },
        {
          title: 'Cajeros',
          icon: 'support_agent',
          path: 'cashiers',
          hide: !this.authService.validateSessionRole([Role.Admin]),
        },
        {
          title: 'CEUCONDI',
          icon: 'contacts',
          path: 'ceucondi',
          hide: !this.authService.validateSessionRole([Role.Admin]),
        },
      ],
    },
    {
      title: 'Habitaciones',
      icon: 'meeting_room',
      path: 'rooms',
      hide: !this.authService.validateSessionRole([Role.Admin, Role.Nurse]),
    },
    {
      title: 'Admisiones',
      icon: 'list_alt',
      path: 'admissions',
      hide: !this.authService.validateSessionRole([
        Role.Admin,
        Role.Receptionist,
        Role.Nurse,
      ]),
    },
    {
      title: 'CEUCONDI',
      icon: 'workspaces',
      path: '',
      expanded:
        this.router.url.includes('products') ||
        this.router.url.includes('inventory') ||
        this.router.url.includes('laboratory') ||
        this.router.url.includes('orders'),
      hide: !this.authService.validateSessionRole([
        Role.Admin,
        Role.CEUCONDI,
        Role.Nurse,
      ]),
      subItems: [
        {
          title: 'Productos / Medicamentos',
          icon: 'vaccines',
          path: 'dashboard/products/list',
          hide: !this.authService.validateSessionRole([Role.Admin]),
        },
        {
          title: 'Inventario General (Entradas y Salidas)',
          icon: 'inventory',
          path: 'dashboard/inventory/list',
          hide: !this.authService.validateSessionRole([Role.Admin]),
        },
        {
          title: 'Laboratorio',
          icon: 'science',
          path: 'dashboard/laboratory/list',
          hide: !this.authService.validateSessionRole([Role.Admin]),
        },
        {
          title: 'Órdenes / Peticiones',
          icon: 'receipt_long',
          path: 'dashboard/orders/list',
          hide: !this.authService.validateSessionRole([
            Role.Admin,
            Role.CEUCONDI,
            Role.Nurse,
          ]),
        },
      ],
    },
    {
      title: 'Caja',
      icon: 'attach_money',
      path: '',
      expanded:
        this.router.url.includes('sale'),
      hide: !this.authService.validateSessionRole([
        Role.Admin, Role.Cashier
      ]),
      subItems: [
        {
          title: 'Ventas / Cobros',
          icon: 'payments',
          path: 'dashboard/sales/list',
          hide: !this.authService.validateSessionRole([Role.Admin, Role.Cashier]),
        },
      ],
    },
  ];

  constructor(
    private readonly router: Router,
    private readonly authService: AuthService,
  ) {}
}
