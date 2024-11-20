import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import { Role } from '../../../core/enums/role.enum';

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
          icon: 'medication',
          path: 'nurses',
          hide: !this.authService.validateSessionRole([Role.Admin]),
        },
        {
          title: 'Receptionistas',
          icon: 'person_apron',
          path: 'receptionists',
          hide: !this.authService.validateSessionRole([Role.Admin]),
        },
      ],
    },
    {
      title: 'Habitaciones',
      icon: 'bedroom_parent',
      path: 'rooms',
      hide: !this.authService.validateSessionRole([Role.Admin]),
    },
    {
      title: 'Admisiones',
      icon: 'list_alt',
      path: 'admissions',
      hide: !this.authService.validateSessionRole([
        Role.Admin,
        Role.Receptionist,
      ]),
    },
  ];

  constructor(
    private readonly router: Router,
    private readonly authService: AuthService,
  ) {}
}
