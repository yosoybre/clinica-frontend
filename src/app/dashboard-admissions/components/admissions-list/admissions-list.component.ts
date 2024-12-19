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
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Observable, lastValueFrom } from 'rxjs';
import { ListHandler } from '../../../core/classes/list-handler.class';
import { AdmissionHttpService } from '../../../dashboard-admissions/services/admission-http.service';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { CommonModule } from '@angular/common';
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
import { GeneralStatusComponent } from '../../../shared/components/general-status/general-status.component';
import { TableEmptyComponent } from '../../../shared/components/table-empty/table-empty.component';
import { Admission } from '../../../shared/models/admission.model';
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';
import { AuthService } from '../../../auth/services/auth.service';
import { Role } from '../../../core/enums/role.enum';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';

@Component({
  selector: 'app-admissions-list',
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
  templateUrl: './admissions-list.component.html',
  styleUrl: './admissions-list.component.css',
})
export class AdmissionsListComponent
  extends ListHandler<Admission>
  implements OnInit, OnDestroy
{
  @ViewChild('idTemplate', { static: true }) idTemplate!: TemplateRef<any>;
  @ViewChild('patientTemplate', { static: true })
  patientTemplate!: TemplateRef<any>;
  @ViewChild('doctorTemplate', { static: true })
  doctorTemplate!: TemplateRef<any>;
  @ViewChild('roomTemplate', { static: true })
  roomTemplate!: TemplateRef<any>;
  @ViewChild('admissionedAtTemplate', { static: true })
  admissionedAtTemplate!: TemplateRef<any>;
  @ViewChild('finishedAtTemplate', { static: true })
  finishedAtTemplate!: TemplateRef<any>;
  @ViewChild('statusTemplate', { static: true })
  statusTemplate!: TemplateRef<any>;
  @ViewChild('paymentStatusTemplate', { static: true })
  paymentStatusTemplate!: TemplateRef<any>;
  @ViewChild('actionsTemplate', { static: true })
  actionsTemplate!: TemplateRef<any>;

  public hasRoleAdmin = this.authService.validateSessionRole([Role.Admin]);

  @Input() showAddNew = true;
  @Input() showActions = true;
  @Input() showLinks = true;
  @Input() showSearchInput = true;
  @Input() patientId!: string;
  @Input() doctorId!: string;
  @Input() roomId!: string;
  @Input() pagination!: { limit?: number };
  @Input() filter!: { [key: string]: any };
  @Output() selectedRow = new EventEmitter<Admission>();

  override data$!: Observable<Admission[]>;
  currentAdmissionSelected: Admission | null = null;

  constructor(
    private readonly admissionService: AdmissionHttpService,
    route: ActivatedRoute,
    router: Router,
    private readonly snackbarService: SnackbarService,
    private readonly authService: AuthService,
  ) {
    super(admissionService, route, router);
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
    this.subscriptions.forEach((subscription) => subscription.unsubscribe());
  }

  private setPaginationSettings() {
    if (this.pagination?.limit) {
      this.limit = this.pagination.limit;
    }

    this.updateQueryParams();
  }

  private setColumns() {
    this.columns = [
      { column: '_id', label: 'ID', sortable: true, template: this.idTemplate },
      {
        column: 'patient_id.full_name',
        label: 'Paciente',
        sortable: true,
        template: this.patientTemplate,
      },
      {
        column: 'doctor_id.full_name',
        label: 'Doctor',
        sortable: true,
        template: this.doctorTemplate,
      },
      {
        column: 'room_id.number',
        label: 'Habitación',
        sortable: true,
        template: this.roomTemplate,
      },
      {
        column: 'status',
        label: 'Estatus',
        sortable: true,
        template: this.statusTemplate,
      },
      ...(this.hasRoleAdmin
        ? [
            {
              column: 'payment_status',
              label: 'Estatus del pago',
              sortable: true,
              template: this.paymentStatusTemplate,
            },
          ]
        : []),
      {
        column: 'admissioned_at',
        label: 'Fecha de admisión',
        sortable: true,
        template: this.admissionedAtTemplate,
      },
      {
        column: 'finished_at',
        label: 'Fecha de alta',
        sortable: true,
        template: this.finishedAtTemplate,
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

  private setFilters(): void {
    const extraFilters = this.filter || {};

    this.filters = {
      status: { $ne: 'deleted' },
      ...(this.patientId ? { patient_id: this.patientId } : {}),
      ...(this.doctorId ? { doctor_id: this.doctorId } : {}),
      ...(this.roomId ? { room_id: this.roomId } : {}),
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
    let path = 'dashboard/admissions/';
    return this.router.navigate([path, 'create']);
  };

  confirmDelete(admission: Admission): void {
    if (admission.status !== 'active') {
      return;
    }

    this.currentAdmissionSelected = admission;
    this.openConfirmation(
      '¿Dar de alta a paciente?',
      `¿Está seguro de dar de alta al paciente ${admission.patient_id}?`,
      'Sí, dar de alta',
      'Cancelar',
      this.deleteAdmission,
    );
  }

  deleteAdmission = async () => {
    try {
      await lastValueFrom(
        this.admissionService.delete(this.currentAdmissionSelected?._id || ''),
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
    this.currentAdmissionSelected = null;
  };

  selectItem(admission: Admission) {
    this.selectedItem = admission;
    this.selectedRow.emit(admission);
  }
}
