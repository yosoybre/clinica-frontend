import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule, Location } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Subject, takeUntil } from 'rxjs';
import { ProductDetailComponent } from '../../components/product-detail/product-detail.component';

@Component({
  selector: 'app-dashboard-products-detail-page',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    RouterModule,
    MatProgressSpinnerModule,
    MatDividerModule,
    ProductDetailComponent
  ],
  templateUrl: './dashboard-products-detail-page.component.html',
  styleUrl: './dashboard-products-detail-page.component.css',
})
export class DashboardProductsDetailPageComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  private readonly dialog = inject(MatDialog);
  public productId!: string;

  constructor(
    private readonly router: Router,
    private route: ActivatedRoute,
    private readonly location: Location,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      this.productId = params.get('id') || '';
    });
  }

  ngOnDestroy(): void {
    // Completa el Subject para liberar las suscripciones pendientes
    this.destroy$.next();
    this.destroy$.complete();
  }

  public navigateToList() {
    this.router.navigate(['dashboard', 'products']);
  }

  public goBack() {
    this.location.back();
  }
}
