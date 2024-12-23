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
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { lastValueFrom, Observable } from 'rxjs';
import { ListHandler } from '../../../core/classes/list-handler.class';
import { Person } from '../../../shared/models/person.model';
import { PersonHttpService } from '../../services/person-http.service';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ShortIdPipe } from '../../../shared/pipes/short-id.pipe';
import { RolesComponent } from '../../../shared/components/roles/roles.component';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Role } from '../../../core/enums/role.enum';
import * as _ from 'lodash';
import { TableEmptyComponent } from '../../../shared/components/table-empty/table-empty.component';
import { PersonTypePipe } from '../../../shared/pipes/person-type.pipe';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AgePipe } from '../../../shared/pipes/age.pipe';
import { GenderPipe } from '../../../shared/pipes/gender.pipe';
import { MatMenuModule } from '@angular/material/menu';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';

@Component({
  selector: 'app-people-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    ShortIdPipe,
    RolesComponent,
    MatSortModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    FormsModule,
    MatIconModule,
    MatInputModule,
    MatButtonModule,
    TableEmptyComponent,
    PersonTypePipe,
    MatTooltipModule,
    RouterModule,
    AgePipe,
    GenderPipe,
    MatMenuModule,
    HasRoleDirective
  ],
  providers: [],
  templateUrl: './people-list.component.html',
  styleUrl: './people-list.component.css',
})
export class PeopleListComponent
  extends ListHandler<Person>
  implements OnInit, OnChanges, OnDestroy
{
  @ViewChild('idTemplate', { static: true }) idTemplate!: TemplateRef<any>;
  @ViewChild('dateOfBirthTemplate', { static: true })
  dateOfBirthTemplate!: TemplateRef<any>;
  @ViewChild('rolesTemplate', { static: true })
  rolesTemplate!: TemplateRef<any>;
  @ViewChild('createdAtTemplate', { static: true })
  createdAtTemplate!: TemplateRef<any>;
  @ViewChild('genderTemplate', { static: true })
  genderTemplate!: TemplateRef<any>;
  @ViewChild('actionsTemplate', { static: true })
  actionsTemplate!: TemplateRef<any>;

  @Input() roles: Role[] = [];
  @Input() showActions = true;
  @Input() showAddNew = true;
  @Input() showRolesColumn = true;
  @Input() pagination!: { limit?: number };

  @Output() selectedRow = new EventEmitter<Person>();

  override data$!: Observable<Person[]>;
  currentPersonSelected: Person | null = null;

  constructor(
    private readonly peopleService: PersonHttpService,
    route: ActivatedRoute,
    router: Router,
    private readonly snackbarService: SnackbarService
  ) {
    super(peopleService, route, router);
  }

  ngOnInit(): void {
    this.setPaginationSettings()
    this.init();
    this.setColumns();
    this.setFilters();
    
  }

  ngOnChanges({ roles }: SimpleChanges): void {
    if (roles && !_.isEqual(roles.previousValue, roles.currentValue)) {
      this.page = 1;
      this.searchSubject.next('');
      this.searchQuery = '';
      this.setFilters();
    }
  }

  ngOnDestroy(): void {
    this.unsubscribe();
  }

  private unsubscribe() {
    this.subscriptions.forEach((subscription) => subscription.unsubscribe());

  }

  private setPaginationSettings() {
    if(this.pagination?.limit) {
      this.limit = this.pagination.limit;
    }

    this.updateQueryParams();
  }

  private setColumns() {
    this.columns = [
      { column: '_id', label: 'ID', sortable: true, template: this.idTemplate },
      { column: 'name', label: 'Nombre(s)', sortable: true },
      { column: 'last_name', label: 'Apellido Paterno', sortable: true },
      { column: 'second_last_name', label: 'Apellido Materno', sortable: true },
      {
        column: 'date_of_birth',
        label: 'Fecha de nacimiento',
        sortable: true,
        template: this.dateOfBirthTemplate,
      },
      ...(this.showRolesColumn ? [{
        column: 'roles',
        label: 'Roles',
        sortable: false,
        template: this.rolesTemplate,
      }] : []),
      {
        column: 'gender',
        label: 'Género',
        sortable: true,
        template: this.genderTemplate,
      },
      {
        column: 'createdAt',
        label: 'Fecha de registro',
        sortable: true,
        defaultSort: true,
        defaultSortDirection: 'desc',
        template: this.createdAtTemplate,
      },
    ];

    if (this.showActions) {
      this.columns.push({
        column: 'actions',
        label: 'Acciones',
        sortable: false,
        template: this.actionsTemplate,
      });
    }
  }

  private setFilters(): void {
    const rolesFilter = { roles: { $in: this.roles || [] } };

    this.filters = {
      $or: [
        { name: { $regex: '{SEARCH_TERM}', $options: 'i' } },
        { last_name: { $regex: '{SEARCH_TERM}', $options: 'i' } },
        { second_last_name: { $regex: '{SEARCH_TERM}', $options: 'i' } },
        { full_name: { $regex: '{SEARCH_TERM}', $options: 'i' } },
      ],
      $and: [
        {
          $or: [
            { deleted: { $exists: false } }, // Si no existe la propiedad `deleted`
            { deleted: false }, // Si la propiedad `deleted` es `false`
          ],
        },
      ],
      ...(this.roles?.length && rolesFilter),
    };

    this.updateQueryParams();
  }

  requestGoToCreate() {
    this.openConfirmation(
      '¿Crear nuevo registro?',
      'Antes de crear un registro, por favor verifique que no existe, esta confirmación ayuda a no crear registros duplicados.',
      'Sí, crear nuevo',
      'Voy a buscar',
      this.goToCreate
    );
  }

  goToCreate = () => {
    const rolesRoutes: Record<Role, string> = {
      [Role.Admin]: 'users',
      [Role.User]: 'users',
      [Role.Patient]: 'patients',
      [Role.Doctor]: 'doctors',
      [Role.Receptionist]: 'receptionists',
      [Role.Nurse]: 'nurses',
      [Role.Cashier]: 'cashiers',
      [Role.CEUCONDI]: 'ceucondi'
    };

    let path = 'dashboard/people/';

    if (this.roles.length === 1) {
      path += rolesRoutes[this.roles[0]];
    }

    return this.router.navigate([path, 'create']);
  };

  confirmDeletePerson(person: Person): void {
    this.currentPersonSelected = person;
    this.openConfirmation(
      'Eliminación de persona',
      `¿Está seguro de eliminar a ${person.full_name}?`,
      'Sí, eliminar',
      'Cancelar',
      this.deletePerson
    );
  }

  deletePerson = async () => {
    try {
      await lastValueFrom(
        this.peopleService.delete(this.currentPersonSelected?._id || '')
      );
      this.init();
      this.snackbarService.openSnackBar(
        'Persona eliminada con éxito',
        'OK',
        'success'
      );
    } catch (e) {
      // @ts-ignore
      const message =  e?.error?.message || 'No fue posible realizar la eliminación';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
    this.currentPersonSelected = null;
  };

  selectItem(person: Person) {
    this.selectedItem = person;
    this.selectedRow.emit(person)
  }
}
