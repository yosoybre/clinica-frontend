import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  inject,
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
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { Inventory } from '../../../shared/models/inventory.model';
import { InventoryHttpService } from '../../services/inventory-http.service';
import { MatDialog } from '@angular/material/dialog';
import { RoleFormModalComponent } from '../../../dashboard-people/components/role-form-modal/role-form-modal.component';
import { FormModalComponent } from '../../../shared/components/form-modal/form-modal.component';
import { FormResponse } from '../../../shared/models/form-response.model';
import { template } from 'lodash';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';
import { AuthService } from '../../../auth/services/auth.service';
import { Role } from '../../../core/enums/role.enum';

@Component({
  selector: 'app-inventory-list',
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
  templateUrl: './inventory-list.component.html',
  styleUrl: './inventory-list.component.css',
})
export class InventoryListComponent
  extends ListHandler<Inventory>
  implements OnInit, OnChanges, OnDestroy
{
  @ViewChild('idTemplate', { static: true }) idTemplate!: TemplateRef<any>;
  @ViewChild('productTemplate', { static: true })
  productTemplate!: TemplateRef<any>;
  @ViewChild('quantityTemplate', { static: true })
  quantityTemplate!: TemplateRef<any>;
  @ViewChild('admissionTemplate', { static: true })
  admissionTemplate!: TemplateRef<any>;
  @ViewChild('createdByTemplate', { static: true })
  createdByTemplate!: TemplateRef<any>;
  @ViewChild('createdAtTemplate', { static: true })
  createdAtTemplate!: TemplateRef<any>;
  @ViewChild('actionsTemplate', { static: true })
  actionsTemplate!: TemplateRef<any>;

  @Input() showActions = false;
  @Input() useQueryParams = true;
  @Input() showAddNew = false;
  @Input() showSearch = false;
  @Input() showProductName = false;
  @Input() pagination!: { limit?: number };
  @Input() productId!: string;
  @Input() admissionId!: string;

  @Output() selectedRow = new EventEmitter<Inventory>();
  @Output() formResponse = new EventEmitter<FormResponse>();
  @Output() listReloaded = new EventEmitter<boolean>();

  override data$!: Observable<Inventory[]>;
  currentInventorySelected: Inventory | null = null;
  protected readonly dialog = inject(MatDialog);
  public readonly hasAdminRole = this.authService.validateSessionRole([
    Role.Admin,
  ]);

  constructor(
    private readonly inventoryService: InventoryHttpService,
    route: ActivatedRoute,
    router: Router,
    private readonly snackbarService: SnackbarService,
    private readonly authService: AuthService,
  ) {
    super(inventoryService, route, router);
  }

  ngOnInit(): void {
    this.setPaginationSettings();
    this.init();
    this.setColumns();
    this.setFilters();
  }

  ngOnDestroy(): void {
    this.unsubscribe();
  }

  ngOnChanges({ productId, admissionId, useQueryParams }: SimpleChanges): void {
    if ((productId && this.productId) || (admissionId && this.admissionId)) {
      this.setFilters();
    }

    if (useQueryParams) {
      this.enableQueryParams = this.useQueryParams;
    }
  }

  private unsubscribe() {
    if (this.queryParamsSubscription) {
      this.queryParamsSubscription.unsubscribe();
    }
  }

  private setColumns() {
    this.columns = [
      { column: '_id', label: 'ID', sortable: true, template: this.idTemplate },
      ...(this.showProductName
        ? [
            {
              column: 'product_id.name',
              label: 'Producto',
              sortable: true,
              template: this.productTemplate,
            },
          ]
        : []),
      {
        column: 'quantity',
        label: 'Cantidad',
        sortable: true,
        template: this.quantityTemplate,
      },
      {
        column: 'admission_id._id',
        label: 'Admisión',
        sortable: true,
        template: this.admissionTemplate,
      },
      ...(this.hasAdminRole
        ? [
            {
              column: 'created_by.full_name',
              label: 'Registrado por',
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
    const productFilters = this.productId ? { product_id: this.productId } : {};
    const admissionFilters = this.admissionId
      ? { admission_id: this.admissionId }
      : {};

    this.filters = {
      $and: [
        productFilters,
        admissionFilters,
        {
          $or: [{ deleted: { $exists: false } }, { deleted: false }],
        },
      ],
    };

    this.updateQueryParams();
  }

  goToCreate = async () => {
    const dialogRef = this.dialog.open(FormModalComponent, {
      data: {
        productId: this.productId,
        type: 'inventory',
      },
    });

    try {
      // Usa lastValueFrom para convertir el Observable a una Promise
      const result = await lastValueFrom(dialogRef.afterClosed());

      if (result?.status) {
        this.reloadList();
      }
    } catch (error) {
      console.error('Error al cerrar el diálogo:', error);
    }
  };

  goToDetail = async (id: string) => {
    const dialogRef = this.dialog.open(FormModalComponent, {
      data: {
        id,
        type: 'inventory-detail',
      },
      minWidth: '500px',
    });
  };

  private reloadList() {
    this.setFilters();
    this.init();
    setTimeout(() => {
      this.listReloaded.emit(true);
    }, 1);
  }

  confirmDelete(inventory: Inventory): void {
    this.currentInventorySelected = inventory;
    this.openConfirmation(
      'Eliminación de registro de inventario',
      `¿Está seguro de eliminar el movimiento?`,
      'Sí, eliminar',
      'Cancelar',
      this.deleteInventory,
    );
  }

  deleteInventory = async () => {
    try {
      await lastValueFrom(
        this.inventoryService.delete(this.currentInventorySelected?._id || ''),
      );
      this.init();
      this.snackbarService.openSnackBar(
        'Movimiento eliminada con éxito',
        'OK',
        'success',
      );
    } catch (e: any) {
      // @ts-ignore
      const message =
        e?.error?.message || 'No fue posible realizar la eliminación';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
    this.currentInventorySelected = null;
  };

  selectItem(inventory: Inventory) {
    this.selectedItem = inventory;
    this.selectedRow.emit(inventory);
  }
}
