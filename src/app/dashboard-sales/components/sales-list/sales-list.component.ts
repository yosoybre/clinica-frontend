import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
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
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';
import { ListHandler } from '../../../core/classes/list-handler.class';
import { GeneralStatusComponent } from '../../../shared/components/general-status/general-status.component';
import { TableEmptyComponent } from '../../../shared/components/table-empty/table-empty.component';
import { Sale } from '../../../shared/models/sale.model';
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { SaleHttpService } from '../../services/sale-http.service';
import { AuthService } from '../../../auth/services/auth.service';
import { Role } from '../../../core/enums/role.enum';

@Component({
  selector: 'app-sales-list',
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
    HasRoleDirective
  ],
  templateUrl: './sales-list.component.html',
  styleUrl: './sales-list.component.css'
})
export class SalesListComponent extends ListHandler<Sale>
implements OnInit, OnDestroy
{
@ViewChild('idTemplate', { static: true }) idTemplate!: TemplateRef<any>;
@ViewChild('patientTemplate', { static: true })
patientTemplate!: TemplateRef<any>;
@ViewChild('totalAmountTemplate', { static: true })
totalAmountTemplate!: TemplateRef<any>;
@ViewChild('createdAtTemplate', { static: true })
createdAtTemplate!: TemplateRef<any>;
@ViewChild('actionsTemplate', { static: true })
actionsTemplate!: TemplateRef<any>;

@Input() showActions = true;
@Input() showAddNew = true;
@Input() pagination!: { limit?: number };

@Output() selectedRow = new EventEmitter<Sale>();

override data$!: Observable<Sale[]>;
currentSaleSelected: Sale | null = null;
public hasAdminRole = this.authService.validateSessionRole([Role.Admin]);

constructor(
  private readonly saleService: SaleHttpService,
  route: ActivatedRoute,
  router: Router,
  private readonly snackbarService: SnackbarService,
  private readonly authService: AuthService,
) {
  super(saleService, route, router);
  this.limit = 50;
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

private unsubscribe() {
  this.subscriptions.forEach((subscription) => subscription.unsubscribe());

}

private setColumns() {
  this.columns = [
    { column: '_id', label: 'ID', sortable: false, template: this.idTemplate },
    { column: 'patient_name', label: 'Paciente', sortable: false, template: this.patientTemplate },
    { column: 'total_amount', label: 'Monto total', sortable: true, template: this.totalAmountTemplate },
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


  this.filters = {
    /*$or: [{ "admission_id.patient_id.full_name": { $regex: '{SEARCH_TERM}', $options: 'i' } }],
    
    $and: [
      {
        $or: [{ deleted: { $exists: false } }, { deleted: false }],
      },
    ],*/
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
  let path = 'dashboard/sales/';
  return this.router.navigate([path, 'create']);
};

confirmDelete(sale: Sale): void {
 

  this.currentSaleSelected = sale;
  this.openConfirmation(
    'Eliminación de venta',
    `¿Está seguro de eliminar la venta?`,
    'Sí, eliminar',
    'Cancelar',
    this.deleteSale,
  );
}

deleteSale = async () => {
  try {
    await lastValueFrom(
      this.saleService.delete(this.currentSaleSelected?._id || ''),
    );
    this.init();
    this.snackbarService.openSnackBar(
      'Venta eliminada con éxito',
      'OK',
      'success',
    );
  } catch (e: any) {
    const message =
      e?.error?.message || 'No fue posible realizar la eliminación';
    this.snackbarService.openSnackBar(message, 'OK', 'error');
  }
  this.currentSaleSelected = null;
};

selectItem(sale: Sale) {
  this.selectedItem = sale;
  this.selectedRow.emit(sale);
}
}