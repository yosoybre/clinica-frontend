import { CommonModule, Location } from '@angular/common';
import { Component, OnChanges, OnDestroy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { lastValueFrom, Subject, takeUntil } from 'rxjs';
import { OrdersFormComponent } from '../../components/orders-form/orders-form.component';
import { FormArray, FormBuilder } from '@angular/forms';
import { orderCompleted } from '../../validators/order-completed.validator';
import { FormHandler } from '../../../core/classes/form-handler.class';
import { Order } from '../../../shared/models/order.model';
import { OrderHttpService } from '../../services/order-http.service';
import { OrderProductsFormComponent } from '../../components/order-products-form/order-products-form.component';
import { SnackbarService } from '../../../shared/services/snackbar.service';

@Component({
  selector: 'app-dashboard-orders-edit-completed-page',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    OrdersFormComponent,
    MatIconModule,
    MatButtonModule,
    RouterModule,
    OrderProductsFormComponent
  ],
  templateUrl: './dashboard-orders-edit-completed-page.component.html',
  styleUrl: './dashboard-orders-edit-completed-page.component.css',
})
export class DashboardOrdersEditCompletedPageComponent
  extends FormHandler<Order>
  implements OnDestroy
{
  orderId!: string;
  private destroy$ = new Subject<void>();
  public saving = false;

  constructor(
    private location: Location,
    router: Router,
    private readonly activatedRoute: ActivatedRoute,
    private fb: FormBuilder,
    route: ActivatedRoute,
    private readonly orderService: OrderHttpService,
  ) {
    super(orderService, route, router);
  }

  ngOnInit(): void {
    this.activatedRoute.paramMap
      .pipe(takeUntil(this.destroy$))
      .subscribe((params) => {
        this.orderId = params.get('id') || '';
        this.resourceId = this.orderId;
        this.init();
      });
    this.setForm();

  }

  ngOnDestroy(): void {
    // Completa el Subject para liberar las suscripciones pendientes
    this.destroy$.next();
    this.destroy$.complete();
  }

  goBack() {
    this.location.back();
  }

  get products(): FormArray {
    return this.form.get('products') as FormArray;
  }

  private setForm() {
    this.form = this.fb.group(
      {
        products: this.fb.array([]),
      },
      { validators: orderCompleted },
    );
  }

  async submitProducts() {
    this.saving = true;
    try {
      const res = await lastValueFrom(this.orderService.attachProductsToCompletedOrder(this.orderId, this.form.get('products')?.value))
      this.snackbarService.openSnackBar(res.message, 'OK', 'success');
      this.navigateToProfile();
    } catch(e: any) {
      const message =  e?.error?.message || 'No fue posible realizar el registro';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
    this.saving = false;
  }

  private navigateToProfile() {
    this.router.navigate(['dashboard', 'orders', this.orderId, 'detail']);
  }
}
