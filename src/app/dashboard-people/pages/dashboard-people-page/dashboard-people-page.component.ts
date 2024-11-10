import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { PeopleListComponent } from '../../components/people-list/people-list.component';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { Role } from '../../../core/enums/role.enum';
import { PersonTypePipe } from '../../../shared/pipes/person-type.pipe';
import {  Subject, take, takeUntil } from 'rxjs';

@Component({
  selector: 'app-dashboard-people-page',
  standalone: true,
  imports: [CommonModule, PeopleListComponent, MatCardModule, PersonTypePipe,],
  templateUrl: './dashboard-people-page.component.html',
  styleUrl: './dashboard-people-page.component.css',
})
export class DashboardPeoplePageComponent implements OnInit {
  roles: Role[] = [];
  private destroy$ = new Subject<void>();

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.parent?.data
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        this.roles = data['roles'];
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
