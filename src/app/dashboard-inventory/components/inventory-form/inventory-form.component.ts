import { CommonModule } from '@angular/common';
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
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';
import { Router, ActivatedRoute } from '@angular/router';
import { FormHandler } from '../../../core/classes/form-handler.class';
import { InventoryHttpService } from '../../../dashboard-inventory/services/inventory-http.service';
import { FormResponse } from '../../../shared/models/form-response.model';
import { Inventory } from '../../../shared/models/inventory.model';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { ProductHttpService } from '../../../dashboard-products/services/product-http.service';
import { Product } from '../../../shared/models/product.model';
import { lastValueFrom, Observable, Subscription, take } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { SelectableListModalComponent } from '../../../shared/components/selectable-list-modal/selectable-list-modal.component';
import { Admission } from '../../../shared/models/admission.model';
import { MatDividerModule } from '@angular/material/divider';
import { GeneralStatusComponent } from '../../../shared/components/general-status/general-status.component';

@Component({
  selector: 'app-inventory-form',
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
    MatButtonToggleModule,
    MatDividerModule,
    GeneralStatusComponent
  ],
  templateUrl: './inventory-form.component.html',
  styleUrl: './inventory-form.component.css',
})
export class InventoryFormComponent
  extends FormHandler<Inventory>
  implements OnChanges, OnDestroy
{
  @Input() id!: string;
  @Input() productId!: string;
  @Output() formResponse = new EventEmitter<FormResponse>();
  @Output() cancelClicked = new EventEmitter<boolean>();

  public product!: Product;
  public admission!: Admission | null;
  private readonly dialog = inject(MatDialog);

  constructor(
    private fb: FormBuilder,
    router: Router,
    route: ActivatedRoute,
    inventoryService: InventoryHttpService,
    private readonly productService: ProductHttpService,
  ) {
    super(inventoryService, route, router);
  }

  ngOnInit(): void {
    this.setForm();
    this.subscribeToEvents();
  }

  ngOnChanges({ productId }: SimpleChanges): void {
    if (productId && this.productId) {
      this.getProduct(this.productId);
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach((subscription) => subscription.unsubscribe());

  }

  private async getProduct(id: string): Promise<void> {
    try {
      const res = await lastValueFrom(this.productService.getById(id));
      this.product = res;
    } catch (e: any) {
      const message = e?.error?.message || 'No fue posible obtener el detalle';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
  }

  private setForm() {
    this.form = this.fb.group({
      product_id: [this.productId, Validators.required],
      type: ['entry', Validators.required],
      quantity: [0, [Validators.required, Validators.min(1)]],
      reason: [''],
      admission_id: [''],
    });

    this.subscribeToFormChanges();
  }

  private subscribeToEvents() {
    this.subscriptions.push(this.formResponse$.subscribe((response) => {
      if (response) {
        this.formResponse.emit(response);
      }
    }));
    this.subscriptions.push(this.dataFound$.subscribe((data) => {
      if (data) {
        this.fillFormForEdition(data);
      }
    }));
  }

  private fillFormForEdition({
    product_id,
    type,
    quantity,
    reason,
    admission_id,
  }: Inventory): void {
    this.form.get('product_id')?.setValue(product_id);
    this.form.get('type')?.setValue(type);
    this.form.get('quantity')?.setValue(quantity);
    this.form.get('reason')?.setValue(reason);
    this.form.get('admission_id')?.setValue(admission_id);
  }

  onCancelClick() {
    this.cancelClicked.emit(true);
  }

  private subscribeToFormChanges() {
    
    const subscription = this.form.get('type')?.valueChanges.subscribe((type) => {
      const quantityControl = this.form.get('quantity');

      if (type === 'exit') {
        // Si es 'exit', establece la validación basada en el stock del producto
        quantityControl?.setValidators([
          Validators.required,
          Validators.min(1),
          Validators.max(this.product?.stock || 0),
        ]);
      } else {
        // Si es 'entry', elimina la validación basada en el stock
        quantityControl?.setValidators([
          Validators.required,
          Validators.min(1),
        ]);
        this.admission = null;
        this.form.get('admission_id')?.setValue('');
      }

      // Revalida el campo después de cambiar los validadores
      quantityControl?.updateValueAndValidity();
    });

    this.subscriptions.push(
      subscription as Subscription
    );
  }

  openList(listType: 'admission') {
    const dialogRef = this.dialog.open(SelectableListModalComponent, {
      data: {
        listType,
        filter: this.getFilters(),
      },
      minWidth: '90vw',
      maxWidth: '95vw',
      minHeight: '90vh',
    });

    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result) => {
        if (result) {
          this.handleResult(result);
        }
      });
  }

  private getFilters(): object {
    return {};
  }

  private handleResult({ item, listType }: any) {
    this.admission = item;
    if (listType === 'admission') {
      this.form.get('admission_id')?.setValue(item?._id);
    }
  }
}
