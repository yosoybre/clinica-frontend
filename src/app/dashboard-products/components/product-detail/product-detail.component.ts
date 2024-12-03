import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, Input, OnDestroy, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subject, takeUntil, lastValueFrom } from 'rxjs';
import { FormModalComponent } from '../../../shared/components/form-modal/form-modal.component';
import { Product } from '../../../shared/models/product.model';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { ProductHttpService } from '../../services/product-http.service';
import { Location } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { InventoryListComponent } from '../../../dashboard-inventory/components/inventory-list/inventory-list.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    RouterModule,
    MatProgressSpinnerModule,
    MatDividerModule,
    InventoryListComponent,
  ],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css',
})
export class ProductDetailComponent implements OnInit, OnDestroy {
  @Input() productId!: string;

  product!: Product;
  private destroy$ = new Subject<void>();
  private readonly dialog = inject(MatDialog);

  constructor(
    private readonly router: Router,
    private readonly snackbarService: SnackbarService,
    private readonly productService: ProductHttpService,
    private route: ActivatedRoute,
    private readonly location: Location,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.getDetails(this.productId);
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

  public openFormEditionModal() {
    const dialogRef = this.dialog.open(FormModalComponent, {
      data: {
        id: this.product?._id,
        type: 'product',
      },
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      if (result?.status) {
        this.getDetails(result?.data?._id);
      }
    });
  }

  public handleListReloaded() {
    this.getDetails(this.product?._id || '');
  }

  public get isLoading(): boolean {
    return this.productService.isLoading;
  }

  private async getDetails(id: string): Promise<void> {
    try {
      const res = await lastValueFrom(this.productService.getById(id));
      this.product = res;
      this.cdr.detectChanges();
    } catch (e) {
      // @ts-ignore
      const message = e?.error?.message || 'No fue posible obtener el detalle';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
  }
}
