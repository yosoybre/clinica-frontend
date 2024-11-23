import { CommonModule, Location } from '@angular/common';
import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
} from '@angular/core';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormArray,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';
import { Router, ActivatedRoute } from '@angular/router';
import { FormHandler } from '../../../core/classes/form-handler.class';
import { OrderHttpService } from '../../../dashboard-orders/services/order-http.service';
import { FormResponse } from '../../../shared/models/form-response.model';
import { Order, OrderProduct } from '../../../shared/models/order.model';
import { OrderProductsFormComponent } from '../order-products-form/order-products-form.component';
import { MatDialog } from '@angular/material/dialog';
import { lastValueFrom, take, takeUntil } from 'rxjs';
import { SelectableListModalComponent } from '../../../shared/components/selectable-list-modal/selectable-list-modal.component';
import { Admission } from '../../../shared/models/admission.model';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { ProductHttpService } from '../../../dashboard-products/services/product-http.service';
import { Product } from '../../../shared/models/product.model';
import { AdmissionHttpService } from '../../../dashboard-admissions/services/admission-http.service';

@Component({
  selector: 'app-orders-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatRadioModule,
    MatProgressSpinnerModule,
    OrderProductsFormComponent,
    MatDividerModule,
    MatIconModule,
  ],
  templateUrl: './orders-form.component.html',
  styleUrl: './orders-form.component.css',
})
export class OrdersFormComponent
  extends FormHandler<Order>
  implements OnChanges, OnDestroy
{
  @Input() id!: string;
  @Output() formResponse = new EventEmitter<FormResponse>();
  @Output() cancelClicked = new EventEmitter<boolean>();

  private readonly dialog = inject(MatDialog);
  public admission!: Admission;
  public loadingEdition = false;

  constructor(
    private fb: FormBuilder,
    router: Router,
    route: ActivatedRoute,
    orderService: OrderHttpService,
    private readonly productService: ProductHttpService,
    private readonly admissionService: AdmissionHttpService,
    private readonly location: Location
  ) {
    super(orderService, route, router);
  }

  ngOnInit(): void {
    this.setForm();
    this.subscribeToEvents();
  }

  ngOnChanges({ id }: SimpleChanges): void {
    if (id && this.id) {
      this.resourceId = this.id;
      this.init();
    }
  }

  ngOnDestroy(): void {
    if (this.formResponseSubscription) {
      this.formResponseSubscription.unsubscribe();
    }
    if (this.dataSubscription) {
      this.dataSubscription.unsubscribe();
    }
  }

  private setForm() {
    this.form = this.fb.group({
      products: this.fb.array([], [Validators.required]),
      admission_id: [''],
    });
  }

  private subscribeToEvents() {
    this.formResponseSubscription = this.formResponse$.subscribe((response) => {
      if (response) {
        this.formResponse.emit(response);
      }
    });
    this.dataSubscription = this.dataFound$.subscribe((data) => {
      if (data) {
        if(data.status !== 'created') {
          this.snackbarService.openSnackBar('No se puede editar esta orden', 'OK', 'info')
          return this.location.back();
        }
        void this.fillFormForEdition(data);
      }
    });
  }

  private async fillFormForEdition({
    products,
    admission_id,
  }: Order): Promise<void> {
    this.loadingEdition = true;
    if (products?.length) {
      for (const orderProduct of products) {
        const fullProd = await lastValueFrom(
          this.productService.getById(orderProduct.product_id),
        );
        this.addProductForEdition(fullProd, orderProduct);
      }
    }

    if (admission_id) {
      const fullAdmission = await lastValueFrom(
        this.admissionService.getById(admission_id),
      );
      fullAdmission.patient_id = fullAdmission.patient;
      fullAdmission.doctor_id = fullAdmission.doctor;
      fullAdmission.room_id = fullAdmission.room;

      this.admission = fullAdmission;
      this.form.get('admission_id')?.setValue(admission_id);
    }

    this.loadingEdition = false;
  }

  get products(): FormArray {
    return this.form.get('products') as FormArray;
  }

  onCancelClick() {
    this.cancelClicked.emit(true);
  }

  onProductsChanged() {
  }

  async openAdmissionList() {
    const dialogRef = this.dialog.open(SelectableListModalComponent, {
      data: {
        listType: 'admission',
        filter: this.getFilters(),
      },
      minWidth: '90vw',
      maxWidth: '95vw',
      minHeight: '90vh',
    });

    try {
      const result = await lastValueFrom(dialogRef.afterClosed());
      if (result.item) {
        this.setAdmission(result.item);
      }
    } catch (error) {
      console.error('Error handling dialog result:', error);
    }
  }

  private setAdmission(admission: Admission) {
    this.form.get('admission_id')?.setValue(admission?._id);
    this.admission = admission;
  }

  private getFilters(): object {
    return { status: 'active' };
  }

  private addProductForEdition(product: Product, orderProduct: OrderProduct) {
    const newProduct = this.fb.group({
      product_id: [orderProduct.product_id, Validators.required],
      code: [product.code || '-'],
      quantity: [
        orderProduct.quantity,
        [Validators.required, Validators.min(1), Validators.max(product.stock)],
      ],
      price: [orderProduct.price, [Validators.required, Validators.min(0)]],
      total: [orderProduct.total, [Validators.required, Validators.min(0)]],
      name: [product.name, Validators.required],
      description: [product.description],
    });

    this.products.push(newProduct);
  }
}
