import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Observable, lastValueFrom } from 'rxjs';
import { ListHandler } from '../../../core/classes/list-handler.class';
import { GeneralStatusComponent } from '../../../shared/components/general-status/general-status.component';
import { TableEmptyComponent } from '../../../shared/components/table-empty/table-empty.component';
import { Order, OrderStatus } from '../../../shared/models/order.model';
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { OrderHttpService } from '../../services/order-http.service';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';
import { Role } from '../../../core/enums/role.enum';
import { AuthService } from '../../../auth/services/auth.service';
import { Profile } from '../../../shared/models/profile.model';

@Component({
  selector: 'app-orders-list',
  standalone: true,
  imports: [
    CommonModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    TableEmptyComponent,
    MatInputModule,
    MatFormFieldModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    ShortIdPipe,
    MatMenuModule,
    RouterModule,
    GeneralStatusComponent,
    MatTooltipModule,
    HasRoleDirective,
  ],
  templateUrl: './orders-list.component.html',
  styleUrl: './orders-list.component.css',
})
export class OrdersListComponent
  extends ListHandler<Order>
  implements OnInit, OnDestroy, OnChanges
{
  @ViewChild('totalTemplate', { static: true })
  totalTemplate!: TemplateRef<any>;
  @ViewChild('createdByTemplate', { static: true })
  createdByTemplate!: TemplateRef<any>;
  @ViewChild('statusTemplate', { static: true })
  statusTemplate!: TemplateRef<any>;
  @ViewChild('paymentStatusTemplate', { static: true })
  paymentStatusTemplate!: TemplateRef<any>;
  @ViewChild('createdAtTemplate', { static: true })
  createdAtTemplate!: TemplateRef<any>;
  @ViewChild('actionsTemplate', { static: true })
  actionsTemplate!: TemplateRef<any>;

  @Input() showActions = true;
  @Input() useQueryParams = true;
  @Input() status: OrderStatus[] = [];
  @Input() admissionId!: string;
  @Input() showAddNew = true;
  @Input() pagination!: { limit?: number };
  @Input() showSearch = true;

  @Output() selectedRow = new EventEmitter<Order>();

  override data$!: Observable<Order[]>;
  currentOrderSelected: Order | null = null;

  public readonly hasAdminRole = this.authService.validateSessionRole([Role.Admin])

  constructor(
    private readonly orderService: OrderHttpService,
    route: ActivatedRoute,
    router: Router,
    private readonly snackbarService: SnackbarService,
    private readonly authService: AuthService,
  ) {
    super(orderService, route, router);
  }

  ngOnInit(): void {
    this.setPaginationSettings();
    this.setColumns();
    this.setFilters();
    this.init();
  }

  ngOnChanges({ useQueryParams, admissionId }: SimpleChanges): void {
    if (admissionId && this.admissionId) {
      this.setFilters();
    }
    if (useQueryParams) {
      this.enableQueryParams = this.useQueryParams;
    }
  }

  ngOnDestroy(): void {
    this.unsubscribe();
  }

  private unsubscribe() {
    this.subscriptions.forEach((subscription) => subscription.unsubscribe());

  }

  private setColumns() {
    this.columns = [
      { column: 'folio', label: 'Folio', sortable: true },
      {
        column: 'status',
        label: 'Estatus',
        sortable: true,
        template: this.statusTemplate,
      },
      ...(this.authService.validateSessionRole([Role.Admin])
      ? [
          {
            column: 'payment_status',
            label: 'Estatus del pago',
            sortable: true,
            template: this.paymentStatusTemplate,
          },
        ]
      : []),
      ...(this.authService.validateSessionRole([Role.Admin])
        ? [
            {
              column: 'total',
              label: 'Total',
              sortable: true,
              template: this.totalTemplate,
            },
          ]
        : []),

      ...(this.authService.validateSessionRole([Role.Admin])
        ? [
            {
              column: 'created_by',
              label: 'Creada por',
              sortable: true,
              template: this.createdByTemplate,
            },
          ]
        : []),
      {
        column: 'createdAt',
        label: 'Fecha de registro',
        sortable: true,
        template: this.createdAtTemplate,
      },
      ...(this.showActions
        ? [
            {
              column: 'actions',
              label: 'Acciones',
              sortable: false,
              template: this.actionsTemplate,
            },
          ]
        : []),
    ];
  }

  private setPaginationSettings() {
    if (this.pagination?.limit) {
      this.limit = this.pagination.limit;
    }

    this.updateQueryParams();
  }

  private setFilters(): void {
    const statusFilter = this.status?.length
      ? { status: { $in: this.status || [] } }
      : { status: { $ne: 'deleted' } };

    const admissionFilters = this.admissionId
      ? { admission_id: this.admissionId }
      : {};

    this.filters = {
      $or: [{ folio: { $regex: '{SEARCH_TERM}', $options: 'i' } }],
      $and: [
        statusFilter,
        admissionFilters,
        {
          $or: [{ deleted: { $exists: false } }, { deleted: false }],
        },
      ],
    };

    this.updateQueryParams();
  }

  requestGoToCreate() {
    this.openConfirmation(
      '¿Crear nuevo registro?',
      'Antes de crear un registro, por favor verifique que no existe, esta confirmación ayuda a no crear registros duplicados.',
      'Sí, crear nuevo',
      'Voy a buscar',
      this.goToCreate,
    );
  }

  goToCreate = () => {
    const path = 'dashboard/orders/create';

    const queryParams = this.admissionId
      ? { admissionId: this.admissionId }
      : {};

    return this.router.navigate([path], { queryParams });
  };

  confirmDelete(order: Order): void {
    if (order.status === 'completed') {
      return;
    }

    this.currentOrderSelected = order;
    this.openConfirmation(
      'Eliminación de orden',
      `¿Está seguro de eliminar la orden?`,
      'Sí, eliminar',
      'Cancelar',
      this.deleteOrder,
    );
  }

  deleteOrder = async () => {
    try {
      await lastValueFrom(
        this.orderService.delete(this.currentOrderSelected?._id || ''),
      );
      this.init();
      this.snackbarService.openSnackBar(
        'Orden eliminada con éxito',
        'OK',
        'success',
      );
    } catch (e: any) {
      const message =
        e?.error?.message || 'No fue posible realizar la eliminación';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
    this.currentOrderSelected = null;
  };

  selectItem(order: Order) {
    this.selectedItem = order;
    this.selectedRow.emit(order);
  }

  get userProfile(): Profile | null {
    return this.authService.userProfile;
  }
}
