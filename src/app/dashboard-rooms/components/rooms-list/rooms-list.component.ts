import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Room } from '../../../shared/models/room.model';
import { ListHandler } from '../../../core/classes/list-handler.class';
import { RoomHttpService } from '../../services/room-http.service';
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

@Component({
  selector: 'app-rooms-list',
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
    MatTooltipModule
  ],
  templateUrl: './rooms-list.component.html',
  styleUrl: './rooms-list.component.css',
})
export class RoomsListComponent extends ListHandler<Room> implements OnInit {
  @ViewChild('idTemplate', { static: true }) idTemplate!: TemplateRef<any>;
  @ViewChild('numberTemplate', { static: true })
  numberTemplate!: TemplateRef<any>;
  @ViewChild('statusTemplate', { static: true })
  statusTemplate!: TemplateRef<any>;
  @ViewChild('createdAtTemplate', { static: true })
  createdAtTemplate!: TemplateRef<any>;
  @ViewChild('actionsTemplate', { static: true })
  actionsTemplate!: TemplateRef<any>;

  override data$!: Observable<Room[]>;
  currentRoomSelected: Room | null = null;

  constructor(
    private readonly roomService: RoomHttpService,
    route: ActivatedRoute,
    router: Router,
    private readonly snackbarService: SnackbarService
  ) {
    super(roomService, route, router);
    this.limit = 50
  }

  ngOnInit(): void {
    this.init();
    this.setColumns();
    this.setFilters();
  }

  private setColumns() {
    this.columns = [
      { column: '_id', label: 'ID', sortable: true, template: this.idTemplate },
      { column: 'number', label: 'Número', sortable: true },
      { column: 'status', label: 'Estatus', sortable: true, template: this.statusTemplate },
      { column: 'createdAt', label: 'Fecha de registro', sortable: true, template: this.createdAtTemplate },
      
      {
        column: 'actions',
        label: 'Acciones',
        sortable: false,
        template: this.actionsTemplate,
      },
    ];
  }

  private setFilters(): void {
    this.filters = {
      $or: [
        { number: { $regex: '{SEARCH_TERM}', $options: 'i' } },
      ],
      $and: [
        {
          $or: [
            { deleted: { $exists: false } }, 
            { deleted: false },
          ],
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
      this.goToCreate
    );
  }

  goToCreate = () => {
    let path = 'dashboard/rooms/';
    return this.router.navigate([path, 'create']);
  };

  confirmDelete(room: Room): void {
    if(room.status === 'occupied') {
      return;
    }

    this.currentRoomSelected = room;
    this.openConfirmation(
      'Eliminación de habitación',
      `¿Está seguro de eliminar la habitación ${room.number}?`,
      'Sí, eliminar',
      'Cancelar',
      this.deleteRoom
    );
  }

  deleteRoom = async () => {
    try {
      await lastValueFrom(
        this.roomService.delete(this.currentRoomSelected?._id || '')
      );
      this.init();
      this.snackbarService.openSnackBar(
        'Habitación eliminada con éxito',
        'OK',
        'success'
      );
    } catch (e) {
      // @ts-ignore
      const message = e?.error?.message || 'No fue posible realizar la eliminación';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
    this.currentRoomSelected = null;
  };
}
