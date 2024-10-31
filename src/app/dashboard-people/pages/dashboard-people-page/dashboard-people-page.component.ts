import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { PeopleListComponent } from '../../components/people-list/people-list.component';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { Role } from '../../../core/enums/role.enum';
import { filter } from 'rxjs';

@Component({
  selector: 'app-dashboard-people-page',
  standalone: true,
  imports: [CommonModule, PeopleListComponent, MatCardModule],
  templateUrl: './dashboard-people-page.component.html',
  styleUrl: './dashboard-people-page.component.css',
})
export class DashboardPeoplePageComponent implements OnInit {
  roles: Role[] = [];

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {
  }

  ngOnInit(): void {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.roles =
          this.activatedRoute.snapshot.firstChild?.data['roles'] || [];
      });
  }

  public get peopleType(): string {
    const presonRole: Record<Role, string> = {
      [Role.Admin]: 'Administradores',
      [Role.User]: 'Usuarios',
      [Role.Patient]: 'Pacientes',
      [Role.Doctor]: 'Médicos',
      [Role.Receptionist]: 'Recepcionistas'
    }

    if(this.roles.length === 1) {
      return presonRole[this.roles[0]];
    } else {
      return 'Personas';
    }
  }
}
