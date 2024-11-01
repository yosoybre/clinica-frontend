import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Role } from '../../../core/enums/role.enum';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { PeopleCreateComponent } from "../../components/people-create/people-create.component";
import { PersonTypePipe } from '../../../shared/pipes/person-type.pipe';

@Component({
  selector: 'app-dashboard-people-create-page',
  standalone: true,
  imports: [CommonModule, MatCardModule, PeopleCreateComponent, PersonTypePipe],
  templateUrl: './dashboard-people-create-page.component.html',
  styleUrl: './dashboard-people-create-page.component.css',
})
export class DashboardPeopleCreatePageComponent implements OnInit {
  roles: Role[] = [];

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.parent?.data.subscribe((data) => {
      this.roles = data['roles'];
      console.log(this.roles);
    });
  }
}
