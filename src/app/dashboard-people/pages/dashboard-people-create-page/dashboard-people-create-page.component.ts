import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Role } from '../../../core/enums/role.enum';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { PeopleCreateComponent } from "../../components/people-create/people-create.component";
import { PersonTypePipe } from '../../../shared/pipes/person-type.pipe';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {Location} from '@angular/common';
import { Subject } from 'rxjs/internal/Subject';
import { takeUntil } from 'rxjs';

@Component({
  selector: 'app-dashboard-people-create-page',
  standalone: true,
  imports: [CommonModule, MatCardModule, PeopleCreateComponent, PersonTypePipe, MatButtonModule, MatIconModule],
  templateUrl: './dashboard-people-create-page.component.html',
  styleUrl: './dashboard-people-create-page.component.css',
})
export class DashboardPeopleCreatePageComponent implements OnInit, OnDestroy {
  roles: Role[] = [];
  private destroy$ = new Subject<void>();

  constructor(private router: Router, private activatedRoute: ActivatedRoute, private location: Location) {}

  ngOnInit(): void {
    this.activatedRoute.parent?.data.pipe(takeUntil(this.destroy$)).subscribe((data) => {
      this.roles = data['roles'];
    });
  }

  ngOnDestroy(): void {
    // Completa el Subject para liberar las suscripciones pendientes
    this.destroy$.next();
    this.destroy$.complete();
  }

  goBack() {
    this.location.back();
  }
}
