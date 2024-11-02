import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Role } from '../../../core/enums/role.enum';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { PeopleCreateComponent } from "../../components/people-create/people-create.component";
import { PersonTypePipe } from '../../../shared/pipes/person-type.pipe';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {Location} from '@angular/common';
import { distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-dashboard-people-create-page',
  standalone: true,
  imports: [CommonModule, MatCardModule, PeopleCreateComponent, PersonTypePipe, MatButtonModule, MatIconModule],
  templateUrl: './dashboard-people-create-page.component.html',
  styleUrl: './dashboard-people-create-page.component.css',
})
export class DashboardPeopleCreatePageComponent implements OnInit {
  roles: Role[] = [];

  constructor(private router: Router, private activatedRoute: ActivatedRoute, private location: Location) {}

  ngOnInit(): void {
    this.activatedRoute.parent?.data
      .pipe(distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr)))
      .subscribe(data => {
        this.roles = data['roles'];
      });
  }

  goBack() {
    this.location.back();
  }
}
