import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { RouterModule } from '@angular/router';

interface MenuItem {
  title: string;
  icon: string;
  subItems?: MenuItem[];
  expanded?: boolean
  path: string;
  queryParams?: { [key: string]: any };
}

@Component({
  selector: 'app-side-menu',
  standalone: true,
  imports: [CommonModule, MatListModule, MatIconModule, RouterModule, MatButtonModule],
  templateUrl: './side-menu.component.html',
  styleUrl: './side-menu.component.scss',
})
export class SideMenuComponent {
  menuItems: MenuItem[] = [
    {
      title: 'Inicio',
      icon: 'home',
      path: 'home'
    },
    {
      title: 'Personas',
      icon: 'supervisor_account',
      path: 'people',
      queryParams: { type: 'all' },
      subItems: [
        { title: 'Ver Todos', icon: 'groups', path: '', queryParams: { type: 'all' } },
        { title: 'Usuarios', icon: 'manage_accounts', path: '/', queryParams: { type: 'user' } }
      ]
    },
    /*
    {
      title: 'Configuración',
      icon: 'settings',
      subItems: [
        { title: 'Perfil', icon: 'account_circle' },
        { title: 'Seguridad', icon: 'lock' }
      ]
    },*/
  ];
}
