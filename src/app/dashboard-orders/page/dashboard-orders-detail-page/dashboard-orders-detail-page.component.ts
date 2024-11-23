import { CommonModule, Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { OrdersDetailComponent } from '../../components/orders-detail/orders-detail.component';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-dashboard-orders-detail-page',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    OrdersDetailComponent,
    MatIconModule,
    RouterModule,
    MatButtonModule
  ],
  templateUrl: './dashboard-orders-detail-page.component.html',
  styleUrl: './dashboard-orders-detail-page.component.css',
})
export class DashboardOrdersDetailPageComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  public orderId!: string

  constructor(private readonly location: Location, private readonly route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      this.orderId = params.get('id') || '';
    });
  }

  ngOnDestroy(): void {
    // Completa el Subject para liberar las suscripciones pendientes
    this.destroy$.next();
    this.destroy$.complete();
  }

  public goBack() {
    this.location.back();
  }

  
}
