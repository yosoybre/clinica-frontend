import { CommonModule, Location } from '@angular/common';
import {
  Component,
  inject,
  Input,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { Subject, takeUntil, lastValueFrom } from 'rxjs';
import { AdmissionsListComponent } from '../../../dashboard-admissions/components/admissions-list/admissions-list.component';
import { OrderHttpService } from '../../../dashboard-orders/services/order-http.service';
import { FormModalComponent } from '../../../shared/components/form-modal/form-modal.component';
import { GeneralStatusComponent } from '../../../shared/components/general-status/general-status.component';
import {
  Order,
  OrderAnalysis,
  OrderProduct,
} from '../../../shared/models/order.model';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { Product } from '../../../shared/models/product.model';
import { ProductHttpService } from '../../../dashboard-products/services/product-http.service';
import { MatSortModule, SortDirection } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';
import { OrderActionModalComponent } from '../order-action-modal/order-action-modal.component';
import { AdmissionHttpService } from '../../../dashboard-admissions/services/admission-http.service';
import { Admission } from '../../../shared/models/admission.model';
import { LabAnalysis } from '../../../shared/models/lab-analysis.model';
import { LabAnalysisHttpService } from '../../../dashboard-lab-analysis/services/lab-analysis-http.service';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';
import { AuthService } from '../../../auth/services/auth.service';
import { Role } from '../../../core/enums/role.enum';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-orders-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    RouterModule,
    MatProgressSpinnerModule,
    GeneralStatusComponent,
    MatDividerModule,
    AdmissionsListComponent,
    MatIconModule,
    MatTableModule,
    MatSortModule,
    ShortIdPipe,
    HasRoleDirective,
    MatTooltipModule,
  
  ],
  templateUrl: './orders-detail.component.html',
  styleUrl: './orders-detail.component.css',
})
export class OrdersDetailComponent implements OnInit, OnDestroy {
  @ViewChild('idTemplate', { static: true }) idTemplate!: TemplateRef<any>;
  @ViewChild('codeTemplate', { static: true }) codeTemplate!: TemplateRef<any>;
  @ViewChild('productTemplate', { static: true })
  productTemplate!: TemplateRef<any>;
  @ViewChild('analysisTemplate', { static: true })
  analysisTemplate!: TemplateRef<any>;
  @ViewChild('descriptionTemplate', { static: true })
  descriptionTemplate!: TemplateRef<any>;
  @ViewChild('quantityTemplate', { static: true })
  quantityTemplate!: TemplateRef<any>;
  @ViewChild('priceTemplate', { static: true })
  priceTemplate!: TemplateRef<any>;
  @ViewChild('analysisPriceTemplate', { static: true })
  analysisPriceTemplate!: TemplateRef<any>;
  @ViewChild('totalTemplate', { static: true })
  totalTemplate!: TemplateRef<any>;

  @Input() id!: string;
  order!: Order;
  private destroy$ = new Subject<void>();
  private readonly dialog = inject(MatDialog);
  public loadingProducts = false;
  public loadingAnalysis = false;
  private products: (Product | OrderProduct)[] = [];
  private analysis: (LabAnalysis | OrderAnalysis)[] = [];
  public admission!: Admission;
  public productListColumns: {
    column: string;
    label: string;
    sortable: boolean;
    defaultSort?: boolean;
    defaultSortDirection?: SortDirection;
    template?: TemplateRef<any>;
  }[] = [];
  public analysisListColumns: {
    column: string;
    label: string;
    sortable: boolean;
    defaultSort?: boolean;
    defaultSortDirection?: SortDirection;
    template?: TemplateRef<any>;
  }[] = [];
  public productsDataSource!: MatTableDataSource<Product | OrderProduct>;
  public analysisDataSource!: MatTableDataSource<LabAnalysis | OrderAnalysis>;
  public hasAdminRole = this.authService.validateSessionRole([Role.Admin]);
  public hasNurseRole = this.authService.validateSessionRole([Role.Nurse]);

  constructor(
    private readonly router: Router,
    private readonly snackbarService: SnackbarService,
    private readonly orderService: OrderHttpService,
    private readonly productService: ProductHttpService,
    private readonly analysisService: LabAnalysisHttpService,
    private readonly admissionService: AdmissionHttpService,
    private readonly route: ActivatedRoute,
    private readonly authService: AuthService,
  ) {}

  ngOnInit(): void {
    if (this.id) {
      this.getDetails(this.id);
    }
  }

  ngOnDestroy(): void {
    // Completa el Subject para liberar las suscripciones pendientes
    this.destroy$.next();
    this.destroy$.complete();
  }

  get productColumnNames(): string[] {
    return this.productListColumns.map((col) => col.column);
  }

  get analysisColumnNames(): string[] {
    return this.analysisListColumns.map((col) => col.column);
  }

  public navigateToList() {
    this.router.navigate(['dashboard', 'orders']);
  }

  public get isLoading(): boolean {
    return this.orderService.isLoading;
  }

  private async getDetails(id: string): Promise<void> {
    try {
      const res = await lastValueFrom(this.orderService.getById(id));
      this.order = res;
      await this.getProducts(this.order.products);
      await this.getAnalysis(this.order.analysis);
      await this.getAdmissionDetails(this.order.admission_id);
    } catch (e: any) {
      const message = e?.error?.message || 'No fue posible obtener el detalle';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
  }

  private async getAdmissionDetails(admissionId?: string): Promise<void> {
    if (!admissionId) return;
    try {
      const res = await lastValueFrom(
        this.admissionService.getById(admissionId),
      );
      this.admission = res;
    } catch (e: any) {
      const message =
        e?.error?.message || 'No fue posible obtener el detalle de la admisión';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
  }

  private async getProducts(orderProducts: OrderProduct[]) {
    this.products = [];
    this.loadingProducts = true;

    for (const orderProduct of orderProducts) {
      try {
        const fullProd = await lastValueFrom(
          this.productService.getById(orderProduct.product_id),
        );
        this.products.push({ ...fullProd, ...orderProduct });
      } catch (e) {
        this.snackbarService.openSnackBar(
          'Error al obtener producto',
          'OK',
          'error',
        );
      }
    }

    this.setProductListColumns();
    this.productsDataSource = new MatTableDataSource(this.products);

    this.loadingProducts = false;
  }

  private async getAnalysis(orderAnalysis: OrderAnalysis[]) {
    this.analysis = [];
    this.loadingAnalysis = true;

    for (const orderAn of orderAnalysis) {
      try {
        const fullAnalysis = await lastValueFrom(
          this.analysisService.getById(orderAn.analysis_id),
        );
        this.analysis.push({ ...fullAnalysis, ...orderAn });
      } catch (e) {
        this.snackbarService.openSnackBar(
          'Error al obtener análisis',
          'OK',
          'error',
        );
      }
    }

    this.setAnalysisListColumns();
    this.analysisDataSource = new MatTableDataSource(this.analysis);

    this.loadingAnalysis = false;
  }

  private setProductListColumns() {
    this.productListColumns = [
      {
        column: '_id',
        label: 'ID',
        sortable: false,
        template: this.idTemplate,
      },
      {
        column: 'code',
        label: 'Código',
        sortable: false,
      },
      {
        column: 'product',
        label: 'Producto',
        sortable: false,
        template: this.productTemplate,
      },
      {
        column: 'description',
        label: 'Descripción',
        sortable: false,
        template: this.descriptionTemplate,
      },
      {
        column: 'quantity',
        label: 'Cantidad',
        sortable: false,
        template: this.quantityTemplate,
      },
      ...(this.authService.validateSessionRole([Role.Admin])
        ? [
            {
              column: 'price',
              label: 'Precio',
              sortable: false,
              template: this.priceTemplate,
            },
          ]
        : []),
      ...(this.authService.validateSessionRole([Role.Admin])
        ? [
            {
              column: 'total',
              label: 'Total',
              sortable: false,
              template: this.totalTemplate,
            },
          ]
        : []),
    ];
  }

  private setAnalysisListColumns() {
    this.analysisListColumns = [
      {
        column: '_id',
        label: 'ID',
        sortable: false,
        template: this.idTemplate,
      },
      {
        column: 'analysis',
        label: 'Análisis',
        sortable: false,
        template: this.analysisTemplate,
      },
      ...(this.authService.validateSessionRole([Role.Admin])
        ? [
            {
              column: 'price',
              label: 'Precio',
              sortable: false,
              template: this.analysisPriceTemplate,
            },
          ]
        : []),
    ];
  }

  async openActionModal(action: 'Send' | 'Cancel' | 'Complete'): Promise<void> {
    const dialogRef = this.dialog.open(OrderActionModalComponent, {
      width: '500px',
      data: {
        action,
        title: this.getActionTitle(action),
        description: this.getActionDescription(action),
        endpoint: this.getActionEndpoint(action),
      },
    });

    try {
      const result = await lastValueFrom(dialogRef.afterClosed());
      if (result?.success) {
        this.snackbarService.openSnackBar(
          result?.response.message || 'Acción realizada exitosamente',
          'OK',
          'success',
        );
        this.getDetails(this.id);
      } else {
        if (result !== null) {
          this.snackbarService.openSnackBar(
            result?.response.message || 'No fue posible realizar la acción',
            'OK',
            'error',
          );
        }
      }
    } catch (e: any) {
      this.snackbarService.openSnackBar(
        e?.error?.message || 'No fue posible realizar la acción',
        'OK',
        'error',
      );
    }
  }

  getActionTitle(action: 'Send' | 'Cancel' | 'Complete'): string {
    switch (action) {
      case 'Send':
        return 'Confirmar Envío';
      case 'Cancel':
        return 'Cancelar Orden';
      case 'Complete':
        return 'Completar Orden';
      default:
        return '';
    }
  }

  getActionDescription(action: 'Send' | 'Cancel' | 'Complete'): string {
    switch (action) {
      case 'Send':
        return '¿Está seguro de enviar esta orden? Una vez enviada no podrá ser modificada';
      case 'Cancel':
        return 'Por favor, indique la razón de la cancelación.';
      case 'Complete':
        return '¿Está seguro de marcar esta orden como completa?';
      default:
        return '';
    }
  }

  getActionEndpoint(action: 'Send' | 'Cancel' | 'Complete'): string {
    switch (action) {
      case 'Send':
        return `order/${this.order._id}/status/pending`;
      case 'Cancel':
        return `order/${this.order._id}/cancel`;
      case 'Complete':
        return `order/${this.order._id}/complete`;
      default:
        return '';
    }
  }

  public get canEditOrder(): boolean {
    return (
      this.authService.validateSessionRole([Role.Admin]) ||
      this.order.created_by._id === this.authService.userProfile?.person?._id
    );
  }

  public get canSendOrder(): boolean {
    return (
      this.authService.validateSessionRole([Role.Admin]) ||
      this.order.created_by._id === this.authService.userProfile?.person?._id
    );
  }

  public get canCancelOrder(): boolean {
    return (
      this.authService.validateSessionRole([Role.Admin, Role.Cashier]) ||
      this.order.created_by._id === this.authService.userProfile?.person?._id
    );
  }

  public get canCompleteOrder(): boolean {
    return (
      this.authService.validateSessionRole([Role.Admin, Role.Cashier])
    );
  }
}
