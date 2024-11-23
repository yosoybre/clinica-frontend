import { CommonModule, Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormResponse } from '../../../shared/models/form-response.model';
import { OrdersFormComponent } from '../../components/orders-form/orders-form.component';
import { lastValueFrom, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-dashboard-orders-edit-page',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    OrdersFormComponent,
    MatIconModule,
    MatButtonModule,
    RouterModule,
  ],
  templateUrl: './dashboard-orders-edit-page.component.html',
  styleUrl: './dashboard-orders-edit-page.component.css',
})
export class DashboardOrdersEditPageComponent implements OnInit, OnDestroy {
  orderId!: string;
  private destroy$ = new Subject<void>();

  constructor(
    private location: Location,
    private readonly router: Router,
    private readonly activatedRoute: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.activatedRoute.paramMap
      .pipe(takeUntil(this.destroy$))
      .subscribe((params) => {
        this.orderId = params.get('id') || '';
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

  handleFormResponse(response: FormResponse) {
    if (response.status) {
      this.navigateToProfile(response.data?._id || '');
    }
  }

  private navigateToProfile(resourceId: string) {
    this.router.navigate(['dashboard', 'orders', resourceId, 'detail']);
  }
}
