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
  FormArray,
  FormGroup,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';
import { Router, ActivatedRoute } from '@angular/router';
import { FormHandler } from '../../../core/classes/form-handler.class';
import { FormResponse } from '../../../shared/models/form-response.model';
import { Sale } from '../../../shared/models/sale.model';
import { SaleHttpService } from '../../services/sale-http.service';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { lastValueFrom } from 'rxjs';
import { SelectableListModalComponent } from '../../../shared/components/selectable-list-modal/selectable-list-modal.component';
import { Admission } from '../../../shared/models/admission.model';
import { MatDialog } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { SaleCheckout } from '../../../shared/models/sale-checkout.model';

@Component({
  selector: 'app-sale-form',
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
    MatIconModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatDividerModule,
  ],
  templateUrl: './sale-form.component.html',
  styleUrl: './sale-form.component.css',
})
export class SaleFormComponent
  extends FormHandler<Sale>
  implements OnChanges, OnDestroy
{
  @Input() id!: string;
  @Output() formResponse = new EventEmitter<FormResponse>();
  @Output() cancelClicked = new EventEmitter<boolean>();
  private readonly dialog = inject(MatDialog);
  public admission!: Admission;
  public saleCheckout!: SaleCheckout;

  constructor(
    private fb: FormBuilder,
    router: Router,
    route: ActivatedRoute,
    private saleService: SaleHttpService,
  ) {
    super(saleService, route, router);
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
    this.subscriptions.forEach((subscription) => subscription.unsubscribe());
  }

  private setForm() {
    this.form = this.fb.group({
      admissionId: ['', Validators.required],
      paymentMethods: this.fb.array([]),
    });
  }

  createPaymentMethod(): FormGroup {
    return this.fb.group({
      method: ['', Validators.required],
      amount: [
        this.remainingAmount,
        [Validators.required, Validators.min(0.01)],
      ],
    });
  }

  // Obtener el FormArray para métodos de pago
  get paymentMethods(): FormArray {
    return this.form.get('paymentMethods') as FormArray;
  }

  // Agregar un nuevo método de pago
  addPaymentMethod(): void {
    this.paymentMethods.push(this.createPaymentMethod());
  }

  get remainingAmount(): number {
    const totalAmount = this.saleCheckout?.totalAmount || 0; // Total general de la venta

    const remainingAmount = Math.max(totalAmount - this.assignedAmount, 0);
    return remainingAmount || 0;
  }

  get remainingPercentage(): number {
    const totalAmount = this.saleCheckout?.totalAmount || 0;
    return totalAmount > 0 ? (this.remainingAmount / totalAmount) * 100 : 0;
  }
  

  get assignedAmount(): number {
    const totalAmount = this.saleCheckout?.totalAmount || 0; // Total general de la venta
    const currentTotal = this.paymentMethods.controls.reduce(
      (sum, control) => sum + (control.get('amount')?.value || 0),
      0,
    ); // Sumar todos los montos existentes
    return currentTotal || 0;
  }

  get assignedPercentage(): number {
    const totalAmount = this.saleCheckout?.totalAmount || 0;
    return totalAmount > 0 ? (this.assignedAmount / totalAmount) * 100 : 0;
  }
  

  // Eliminar un método de pago específico
  removePaymentMethod(index: number): void {
    this.paymentMethods.removeAt(index);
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
      if (result?.item) {
        this.setAdmission(result.item);
      }
    } catch (error) {
      console.error('Error handling dialog result:', error);
    }
  }

  private getFilters(): object {
    return { status: 'finished', payment_status: 'unpaid' };
  }

  private setAdmission(admission: Admission) {
    this.form.get('admissionId')?.setValue(admission?._id);
    this.admission = admission;
  }

  private subscribeToEvents() {
    this.subscriptions.push(
      this.formResponse$.subscribe((response) => {
        if (response) {
          this.formResponse.emit(response);
        }
      }),
    );
    this.subscriptions.push(
      this.dataFound$.subscribe((data) => {
        if (data) {
          this.fillFormForEdition(data);
        }
      }),
    );

    const formSubscription = this.form
      .get('admissionId')
      ?.valueChanges.subscribe(async (value) => {
        this.saleCheckout = await lastValueFrom(
          this.saleService.getSaleCheckout(value),
        );

        if (this.saleCheckout) {
          this.addPaymentMethod();
        }
      });

    if (formSubscription) {
      this.subscriptions.push(formSubscription);
    }
  }

  private fillFormForEdition({ admission_id }: Sale): void {
    this.form.get('number')?.setValue(admission_id);
  }

  onCancelClick() {
    this.cancelClicked.emit(true);
  }
}
