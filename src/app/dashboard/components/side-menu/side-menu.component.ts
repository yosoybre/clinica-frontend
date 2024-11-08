import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { Router, RouterModule } from '@angular/router';

interface MenuItem {
  title: string;
  icon: string;
  subItems?: MenuItem[];
  expanded?: boolean;
  path: string;
  queryParams?: { [key: string]: any };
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
        { title: 'Ver Todos', icon: 'groups', path: 'list' },
        { title: 'Usuarios', icon: 'manage_accounts', path: 'users' },
        { title: 'Pacientes', icon: 'personal_injury', path: 'patients' },
        { title: 'Médicos', icon: 'medication', path: 'doctors' },
        { title: 'Enfermeros/as', icon: 'medication', path: 'nurses' },
        {
          title: 'Receptionistas',
          icon: 'person_apron',
          path: 'receptionists',
        },
      ],
    },
    {
      title: 'Habitaciones',
      icon: 'bedroom_parent',
      path: 'rooms',
    },
    {
      title: 'Admisiones',
      icon: 'list_alt',
      path: 'admissions',
    },
  ];

  constructor(private readonly router: Router) {

  }
}
