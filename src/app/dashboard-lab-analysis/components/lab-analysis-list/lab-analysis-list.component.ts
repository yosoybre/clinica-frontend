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
import { ListHandler } from '../../../core/classes/list-handler.class';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import _ from 'lodash';
import { lastValueFrom, Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TableEmptyComponent } from '../../../shared/components/table-empty/table-empty.component';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';
import { MatMenuModule } from '@angular/material/menu';
import { GeneralStatusComponent } from '../../../shared/components/general-status/general-status.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { LabAnalysis } from '../../../shared/models/lab-analysis.model';
import { LabAnalysisHttpService } from '../../services/lab-analysis-http.service';
import { AuthService } from '../../../auth/services/auth.service';
import { Role } from '../../../core/enums/role.enum';

@Component({
  selector: 'app-lab-analysis-list',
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
  ],
  templateUrl: './lab-analysis-list.component.html',
  styleUrl: './lab-analysis-list.component.css',
})
export class LabAnalysisListComponent
  extends ListHandler<LabAnalysis>
  implements OnInit, OnDestroy
{
  @ViewChild('idTemplate', { static: true }) idTemplate!: TemplateRef<any>;
  @ViewChild('nameTemplate', { static: true })
  nameTemplate!: TemplateRef<any>;
  @ViewChild('priceTemplate', { static: true })
  priceTemplate!: TemplateRef<any>;
  @ViewChild('createdAtTemplate', { static: true })
  createdAtTemplate!: TemplateRef<any>;
  @ViewChild('actionsTemplate', { static: true })
  actionsTemplate!: TemplateRef<any>;

  @Input() showActions = true;
  @Input() showAddNew = true;
  @Input() showCreatedAt = true;
  @Input() pagination!: { limit?: number };
  @Input() filter!: { [key: string]: any };

  @Output() selectedRow = new EventEmitter<LabAnalysis>();

  override data$!: Observable<LabAnalysis[]>;
  currentLabAnalysisSelected: LabAnalysis | null = null;

  constructor(
    private readonly labService: LabAnalysisHttpService,
    route: ActivatedRoute,
    router: Router,
    private readonly snackbarService: SnackbarService,
    private readonly authService: AuthService,
  ) {
    super(labService, route, router);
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
    if (this.queryParamsSubscription) {
      this.queryParamsSubscription.unsubscribe();
    }
  }

  private setColumns() {
    this.columns = [
      { column: '_id', label: 'ID', sortable: true, template: this.idTemplate },
      { column: 'name', label: 'Nombre', sortable: true },
      ...(this.authService.validateSessionRole([Role.Admin])
        ? [
            {
              column: 'price',
              label: 'Precio',
              sortable: true,
              template: this.priceTemplate,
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
      $or: [{ name: { $regex: '{SEARCH_TERM}', $options: 'i' } }],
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
    let path = 'dashboard/laboratory/';
    return this.router.navigate([path, 'create']);
  };

  confirmDelete(analysis: LabAnalysis): void {
    this.currentLabAnalysisSelected = analysis;
    this.openConfirmation(
      'Eliminación de análisis',
      `¿Está seguro de eliminar el análisis ${analysis.name}?`,
      'Sí, eliminar',
      'Cancelar',
      this.deleteLabAnalysis,
    );
  }

  deleteLabAnalysis = async () => {
    try {
      await lastValueFrom(
        this.labService.delete(this.currentLabAnalysisSelected?._id || ''),
      );
      this.init();
      this.snackbarService.openSnackBar(
        'Habitación eliminada con éxito',
        'OK',
        'success',
      );
    } catch (e: any) {
      const message =
        e?.error?.message || 'No fue posible realizar la eliminación';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
    this.currentLabAnalysisSelected = null;
  };

  selectItem(analysis: LabAnalysis) {
    this.selectedItem = analysis;
    this.selectedRow.emit(analysis);
  }
}
