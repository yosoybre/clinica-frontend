import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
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
import { TableEmptyComponent } from '../../../shared/components/table-empty/table-empty.component';
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { Product } from '../../../shared/models/product.model';
import { ProductHttpService } from '../../services/product-http.service';
import { AuthService } from '../../../auth/services/auth.service';
import { Role } from '../../../core/enums/role.enum';

@Component({
  selector: 'app-products-list',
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
    MatTooltipModule,
  ],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.css',
})
export class ProductsListComponent
  extends ListHandler<Product>
  implements OnInit, OnDestroy
{
  @ViewChild('idTemplate', { static: true }) idTemplate!: TemplateRef<any>;
  @ViewChild('codeTemplate', { static: true })
  codeTemplate!: TemplateRef<any>;
  @ViewChild('priceTemplate', { static: true })
  priceTemplate!: TemplateRef<any>;
  @ViewChild('salePriceTemplate', { static: true })
  salePriceTemplate!: TemplateRef<any>;
  @ViewChild('stockTemplate', { static: true })
  stockTemplate!: TemplateRef<any>;
  @ViewChild('createdAtTemplate', { static: true })
  createdAtTemplate!: TemplateRef<any>;
  @ViewChild('actionsTemplate', { static: true })
  actionsTemplate!: TemplateRef<any>;

  @Input() showActions = true;
  @Input() showAddNew = true;
  @Input() showCreatedAt = true;
  @Input() pagination!: { limit?: number };
  @Input() filter!: { [key: string]: any };

  @Output() selectedRow = new EventEmitter<Product>();

  override data$!: Observable<Product[]>;
  currentProductSelected: Product | null = null;

  constructor(
    private readonly productService: ProductHttpService,
    route: ActivatedRoute,
    router: Router,
    private readonly snackbarService: SnackbarService,
    private readonly authService: AuthService,
  ) {
    super(productService, route, router);
  }

  ngOnInit(): void {
    this.setPaginationSettings();
    this.init();
    this.setColumns();
    this.setFilters();
  }

  ngOnDestroy(): void {
    this.unsubscribe();
    this.clearQueryParams();
  }

  private unsubscribe() {
    if (this.queryParamsSubscription) {
      this.queryParamsSubscription.unsubscribe();
    }
  }

  private setColumns() {
    this.columns = [
      { column: '_id', label: 'ID', sortable: true, template: this.idTemplate },
      { column: 'code', label: 'Código', sortable: true },
      {
        column: 'name',
        label: 'Nombre',
        sortable: true,
      },
      {
        column: 'description',
        label: 'Descripción',
        sortable: true,
      },
      ...(this.authService.validateSessionRole([Role.Admin])
        ? [
            {
              column: 'stock',
              label: 'Existencias',
              sortable: true,
              template: this.stockTemplate,
            },
          ]
        : []),
      ...(this.authService.validateSessionRole([Role.Admin])
        ? [
            {
              column: 'price',
              label: 'Precio unitario',
              sortable: true,
              template: this.priceTemplate,
            },
          ]
        : []),

      ...(this.authService.validateSessionRole([Role.Admin])
        ? [
            {
              column: 'sale_price',
              label: 'Precio de venta',
              sortable: true,
              template: this.salePriceTemplate,
            },
          ]
        : []),
      ...(this.showCreatedAt
        ? [
            {
              column: 'createdAt',
              label: 'Fecha de registro',
              sortable: true,
              template: this.createdAtTemplate,
            },
          ]
        : []),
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
    const extraFilters = this.filter || {};
    this.filters = {
      $or: [
        { code: { $regex: '{SEARCH_TERM}', $options: 'i' } },
        { name: { $regex: '{SEARCH_TERM}', $options: 'i' } },
        { description: { $regex: '{SEARCH_TERM}', $options: 'i' } },
      ],
      $and: [
        {
          $or: [{ deleted: { $exists: false } }, { deleted: false }],
        },
      ],
      ...extraFilters,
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
    let path = 'dashboard/products/';
    return this.router.navigate([path, 'create']);
  };

  confirmDelete(product: Product): void {
    this.currentProductSelected = product;
    this.openConfirmation(
      'Eliminación de producto',
      `¿Está seguro de eliminar el producto ${product.name}?`,
      'Sí, eliminar',
      'Cancelar',
      this.deleteProduct,
    );
  }

  deleteProduct = async () => {
    try {
      await lastValueFrom(
        this.productService.delete(this.currentProductSelected?._id || ''),
      );
      this.init();
      this.snackbarService.openSnackBar(
        'Producto eliminado con éxito',
        'OK',
        'success',
      );
    } catch (e: any) {
      const message =
        e?.error?.message || 'No fue posible realizar la eliminación';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
    this.currentProductSelected = null;
  };

  selectItem(product: Product) {
    this.selectedItem = product;
    this.selectedRow.emit(product);
  }
}
