import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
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
  ],
  templateUrl: './people-list.component.html',
  styleUrl: './people-list.component.css',
})
export class PeopleListComponent extends ListHandler<Person> implements OnInit {
  @ViewChild('idTemplate', { static: true }) idTemplate!: TemplateRef<any>;
  @ViewChild('dateOfBirthTemplate', { static: true }) dateOfBirthTemplate!: TemplateRef<any>;
  @ViewChild('rolesTemplate', { static: true }) rolesTemplate!: TemplateRef<any>;
  @ViewChild('createdAtTemplate', { static: true }) createdAtTemplate!: TemplateRef<any>;
  @ViewChild('updatedAtTemplate', { static: true }) updatedAtTemplate!: TemplateRef<any>;

  override data$!: Observable<Person[]>;

  constructor(
    private readonly peopleService: PersonHttpService,
    route: ActivatedRoute,
    router: Router
  ) {
    super(peopleService, route, router);
  }

  ngOnInit(): void {
    this.init();
    this.setColumns();
  }

  private setColumns() {
    this.columns = [
      { column: '_id', label: 'ID', sortable: true, template: this.idTemplate },
      { column: 'name', label: 'Nombre(s)', sortable: true },
      { column: 'last_name', label: 'Apellido Paterno', sortable: true },
      { column: 'second_last_name', label: 'Apellido Materno', sortable: true, },
      { column: 'date_of_birth', label: 'Fecha de nacimiento', sortable: true, template: this.dateOfBirthTemplate },
      { column: 'roles', label: 'Roles', sortable: false, template: this.rolesTemplate }, // No sortable
      {
        column: 'createdAt',
        label: 'Fecha de registro',
        sortable: true,
        defaultSort: true,
        defaultSortDirection: 'desc',
        template: this.createdAtTemplate
      },
      {
        column: 'updatedAt',
        label: 'Fecha de última modificación',
        sortable: true,template:
        this.updatedAtTemplate
      },
    ];
  }

  
  
}
