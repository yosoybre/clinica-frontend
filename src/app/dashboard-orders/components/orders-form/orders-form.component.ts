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
import {
  Order,
  OrderAnalysis,
  OrderProduct,
} from '../../../shared/models/order.model';
import { OrderProductsFormComponent } from '../order-products-form/order-products-form.component';
import { MatDialog } from '@angular/material/dialog';
import { lastValueFrom, Subject, Subscription, take, takeUntil } from 'rxjs';
import { SelectableListModalComponent } from '../../../shared/components/selectable-list-modal/selectable-list-modal.component';
import { Admission } from '../../../shared/models/admission.model';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { ProductHttpService } from '../../../dashboard-products/services/product-http.service';
import { Product } from '../../../shared/models/product.model';
import { AdmissionHttpService } from '../../../dashboard-admissions/services/admission-http.service';
import { LabAnalysis } from '../../../shared/models/lab-analysis.model';
import { LabAnalysisHttpService } from '../../../dashboard-lab-analysis/services/lab-analysis-http.service';
import { OrderAnalysisFormComponent } from '../order-analysis-form/order-analysis-form.component';
import { orderCompleted } from '../../validators/order-completed.validator';
import { AuthService } from '../../../auth/services/auth.service';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';
import { Role } from '../../../core/enums/role.enum';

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
    OrderAnalysisFormComponent,
    HasRoleDirective,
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
  private unsubscribe$ = new Subject<void>();

  private readonly dialog = inject(MatDialog);
  public admission!: Admission;
  public loadingEdition = false;
  private queryParamsSubscription!: Subscription;
  public hasAdminRole = this.authService.validateSessionRole([Role.Admin]);

  constructor(
    private fb: FormBuilder,
    router: Router,
    route: ActivatedRoute,
    orderService: OrderHttpService,
    private readonly productService: ProductHttpService,
    private readonly analysisService: LabAnalysisHttpService,
    private readonly admissionService: AdmissionHttpService,
    private readonly location: Location,
    private readonly authService: AuthService,
  ) {
    super(orderService, route, router);
  }

  ngOnInit(): void {
    this.setForm();
    this.subscribeToEvents();
    this.setAdmissionIfExists();

    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  async ngOnChanges({ id }: SimpleChanges): Promise<void> {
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

    if (this.queryParamsSubscription) {
      this.queryParamsSubscription.unsubscribe();
    }
  }

  private canEditOrder(order: Order) {
    if (order.status !== 'created') {
      this.snackbarService.openSnackBar(
        'No se puede editar esta orden porque su estatus no es "Creada"',
        'OK',
        'info',
      );
      return this.location.back();
    } else if (
      !(
        this.hasAdminRole ||
        order.created_by?._id === this.authService.userProfile?.person._id
      )
    ) {
      this.snackbarService.openSnackBar(
        'No se puede editar esta orden porque no tienes los permisos necesarios',
        'OK',
        'info',
      );
      return this.location.back();
    }
  }

  private setAdmissionIfExists() {
    this.queryParamsSubscription = this.route.queryParamMap.subscribe(
      (params) => {
        const admissionId = params.get('admissionId');
        if (admissionId) {
          this.getAndSetAdmission(admissionId);
        }
      },
    );
  }

  private setForm() {
    this.form = this.fb.group(
      {
        products: this.fb.array([]),
        analysis: this.fb.array([]),
        admission_id: [''],
        total: [
          0,
          [
            ...(this.authService.validateSessionRole([Role.Admin])
              ? [Validators.required]
              : []),
          ],
        ],
      },
      { validators: orderCompleted },
    );

    this.form
      .get('products')
      ?.valueChanges.pipe(takeUntil(this.unsubscribe$)) // Desuscripción automática
      .subscribe(() => {
        this.updateTotal();
      });

    this.form
      .get('analysis')
      ?.valueChanges.pipe(takeUntil(this.unsubscribe$)) // Desuscripción automática
      .subscribe(() => {
        this.updateTotal();
      });
  }

  private updateTotal() {
    const products = this.form.get('products')?.value || [];
    const analysis = this.form.get('analysis')?.value || [];

    const productTotal = products.reduce(
      (sum: number, product: any) => sum + (product.total || 0),
      0,
    );
    const analysisTotal = analysis.reduce(
      (sum: number, analysisItem: any) => sum + (analysisItem.price || 0),
      0,
    );

    const total = productTotal + analysisTotal;

    // Actualizar el valor del campo 'total'
    this.form.get('total')?.setValue(total, { emitEvent: false });
  }

  private subscribeToEvents() {
    this.formResponseSubscription = this.formResponse$.subscribe((response) => {
      if (response) {
        this.formResponse.emit(response);
      }
    });
    this.dataSubscription = this.dataFound$.subscribe((data) => {
      if (data) {
        this.canEditOrder(data)
        void this.fillFormForEdition(data);
      }
    });
  }

  private async fillFormForEdition({
    products,
    analysis,
    admission_id,
    total,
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

    if (analysis?.length) {
      for (const orderAnalysis of analysis) {
        const fullAnalysis = await lastValueFrom(
          this.analysisService.getById(orderAnalysis.analysis_id),
        );
        this.addAnalysisForEdition(fullAnalysis, orderAnalysis);
      }
    }

    if (admission_id) {
      await this.getAndSetAdmission(admission_id);
    }

    this.form.get('total')?.setValue(total);

    this.loadingEdition = false;
  }

  get products(): FormArray {
    return this.form.get('products') as FormArray;
  }

  get analysis(): FormArray {
    return this.form.get('analysis') as FormArray;
  }

  private async getAndSetAdmission(admissionId: string) {
    const fullAdmission = await lastValueFrom(
      this.admissionService.getById(admissionId),
    );
    fullAdmission.patient_id = fullAdmission.patient;
    fullAdmission.doctor_id = fullAdmission.doctor;
    fullAdmission.room_id = fullAdmission.room;

    this.admission = fullAdmission;
    this.form.get('admission_id')?.setValue(admissionId);
  }

  onCancelClick() {
    this.cancelClicked.emit(true);
    this.location.back();
  }

  onProductsChanged() {
    this.updateTotal();
  }
  onAnalysisChanged() {
    this.updateTotal();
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
      price: [
        orderProduct.price,
        [
          ...(this.authService.validateSessionRole([Role.Admin])
            ? [Validators.required]
            : []),
          Validators.min(0),
        ],
      ],
      total: [
        orderProduct.total,
        [
          ...(this.authService.validateSessionRole([Role.Admin])
            ? [Validators.required]
            : []),
          Validators.min(0),
        ],
      ],
      name: [product.name, Validators.required],
      description: [product.description],
    });

    this.products.push(newProduct);
  }

  private addAnalysisForEdition(
    analysis: LabAnalysis,
    analysisProduct: OrderAnalysis,
  ) {
    const newProduct = this.fb.group({
      analysis_id: [analysisProduct.analysis_id, Validators.required],
      price: [
        analysisProduct.price,
        [
          ...(this.authService.validateSessionRole([Role.Admin])
            ? [Validators.required]
            : []),
          Validators.min(0),
        ],
      ],
      name: [
        analysis.name,
        [
          ...(this.authService.validateSessionRole([Role.Admin])
            ? [Validators.required]
            : []),
        ],
      ],
    });

    this.analysis.push(newProduct);
  }
}
