import { Component, EventEmitter, inject, Input, OnDestroy, Output } from '@angular/core';
import { Person } from '../../../shared/models/person.model';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { DATE_FORMAT } from '../../../core/constants/date-format';
import { AgePipe } from '../../../shared/pipes/age.pipe';
import { ConfirmationDialogService } from '../../../shared/services/confirmation-dialog.service';
import { PersonHttpService } from '../../services/person-http.service';
import { lastValueFrom, Subject, takeUntil } from 'rxjs';
import { Location } from '@angular/common';
import { GenderPipe } from '../../../shared/pipes/gender.pipe';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RoleFormModalComponent } from '../role-form-modal/role-form-modal.component';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';

@Component({
  selector: 'app-person-profile-tab',
  standalone: true,
  imports: [
    MatDividerModule,
    CommonModule,
    MatIconModule,
    MatButtonModule,
    AgePipe,
    GenderPipe,
    MatDialogModule,
    HasRoleDirective,
  ],
  templateUrl: './person-profile-tab.component.html',
  styleUrl: './person-profile-tab.component.css',
})
export class PersonProfileTabComponent implements OnDestroy {
  @Input() person!: Person;
  @Output() reloadResource = new EventEmitter<boolean>();

  public dateFormat = DATE_FORMAT;
  private snackbarService = inject(SnackbarService);
  private readonly location = inject(Location);
  readonly dialog = inject(MatDialog);
  private destroy$ = new Subject<void>();

  constructor(
    private readonly confirmDialogService: ConfirmationDialogService,
    private readonly peopleService: PersonHttpService
  ) {}

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  confirmDeletePerson(): void {
    this.openConfirmation(
      'Eliminación de persona',
      '¿Está seguro de eliminar a la persona?',
      'Sí, eliminar',
      'Cancelar',
      this.deletePerson
    );
  }

  deletePerson = async () => {
    try {
      await lastValueFrom(this.peopleService.delete(this.person?._id));
      this.snackbarService.openSnackBar(
        'Persona eliminada con éxito',
        'OK',
        'success'
      );
      this.location.back();
    } catch (e) {
      // @ts-ignore
      const message =  (e as any)?.error?.message || 'No fue posible realizar la eliminación';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    }
  };

  openConfirmation(
    title: string,
    message: string,
    confirmText: string,
    cancelText: string,
    actionConfirm?: () => any
  ): void {
    this.confirmDialogService
      .confirm({
        title,
        message,
        confirmText,
        cancelText,
      }).pipe(takeUntil(this.destroy$))
      .subscribe((confirmed) => {
        if (confirmed && actionConfirm) {
          actionConfirm();
        }
      });
  }

  openEditDialog() {
    const dialogRef = this.dialog.open(RoleFormModalComponent, {
      data: {
        person: this.person,
        role: 'person'
      },
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      if(result?.status) {
        this.reloadResource.emit(true)

      }
    });
  }
}
