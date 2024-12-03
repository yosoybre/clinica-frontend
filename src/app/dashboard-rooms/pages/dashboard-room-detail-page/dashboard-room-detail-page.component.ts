import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { RoomFormComponent } from '../../components/room-form/room-form.component';
import { Room } from '../../../shared/models/room.model';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RoomHttpService } from '../../services/room-http.service';
import { GeneralStatusComponent } from '../../../shared/components/general-status/general-status.component';
import { lastValueFrom, Subject, takeUntil } from 'rxjs';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialog } from '@angular/material/dialog';
import { FormModalComponent } from '../../../shared/components/form-modal/form-modal.component';
import { Location } from '@angular/common';
import { AdmissionsListComponent } from '../../../dashboard-admissions/components/admissions-list/admissions-list.component';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';
import { AuthService } from '../../../auth/services/auth.service';
import { Role } from '../../../core/enums/role.enum';
@Component({
  selector: 'app-dashboard-room-detail-page',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    RoomFormComponent,
    MatIconModule,
    MatButtonModule,
    RouterModule,
    MatProgressSpinnerModule,
    GeneralStatusComponent,
    MatDividerModule,
    AdmissionsListComponent,
    HasRoleDirective,
  ],
  templateUrl: './dashboard-room-detail-page.component.html',
  styleUrl: './dashboard-room-detail-page.component.css',
})
export class DashboardRoomDetailPageComponent implements OnInit, OnDestroy {
  room!: Room;
  private destroy$ = new Subject<void>();
  private readonly dialog = inject(MatDialog);
  public showPeopleLinks = this.authService.validateSessionRole([Role.Admin]);

  constructor(
    private readonly router: Router,
    private readonly snackbarService: SnackbarService,
    private readonly roomService: RoomHttpService,
    private route: ActivatedRoute,
    private readonly location: Location,
    private readonly authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      this.getDetails(params.get('id') || '');
    });
  }

  ngOnDestroy(): void {
    // Completa el Subject para liberar las suscripciones pendientes
    this.destroy$.next();
    this.destroy$.complete();
  }

  public navigateToList() {
    this.router.navigate(['dashboard', 'rooms']);
  }

  public goBack() {
    this.location.back();
  }

  public openFormEditionModal() {
    const dialogRef = this.dialog.open(FormModalComponent, {
      data: {
        id: this.room._id,
        type: 'room',
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntil(this.destroy$))
      .subscribe((result) => {
        if (result?.status) {
          this.getDetails(result?.data?._id);
        }
      });
  }

  public get isLoading(): boolean {
    return this.roomService.isLoading;
  }

  private async getDetails(id: string): Promise<void> {
    try {
      const res = await lastValueFrom(this.roomService.getById(id));
      this.room = res;
    } catch (e) {
      // @ts-ignore
      const message = e?.error?.message || 'No fue posible obtener el detalle';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
  }
}
