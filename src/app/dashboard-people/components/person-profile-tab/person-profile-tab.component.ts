import { Component, inject, Input } from '@angular/core';
import { Person } from '../../../shared/models/person.model';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { DATE_FORMAT } from '../../../core/constants/date-format';
import { AgePipe } from '../../../shared/pipes/age.pipe';
import { ConfirmationDialogService } from '../../../shared/services/confirmation-dialog.service';
import { PersonHttpService } from '../../services/person-http.service';
import { lastValueFrom } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Location } from '@angular/common';
import { GenderPipe } from '../../../shared/pipes/gender.pipe';

@Component({
  selector: 'app-person-profile-tab',
  standalone: true,
  imports: [
    MatDividerModule,
    CommonModule,
    MatIconModule,
    MatButtonModule,
    AgePipe,
    GenderPipe
  ],
  templateUrl: './person-profile-tab.component.html',
  styleUrl: './person-profile-tab.component.css',
})
export class PersonProfileTabComponent {
  @Input() person!: Person;

  public dateFormat = DATE_FORMAT;
  private _snackBar = inject(MatSnackBar);
  private readonly location = inject(Location);

  constructor(
    private readonly confirmDialogService: ConfirmationDialogService,
    private readonly peopleService: PersonHttpService,
    
  ) {}

  confirmDeletePerson(): void {
    this.openConfirmation(
      'Eliminación de usuario',
      '¿Está seguro de eliminar a la persona?',
      'Sí, eliminar',
      'Cancelar',
      this.deletePerson
    );
  }

  deletePerson = async () => {
    try {
      await lastValueFrom(this.peopleService.delete(this.person?._id));
      this.openSnackBar('Persona eliminada con éxito', 'OK');
      this.location.back();
    } catch (e) {
      // @ts-ignore
      const message =e?.error?.message || 'No fue posible realizar la eliminación';
      this.openSnackBar(message, 'OK');
    }
  };

  private openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action, {
      horizontalPosition: 'right',
      verticalPosition: 'top',
      duration: 5000,
    });
  }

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
      })
      .subscribe((confirmed) => {
        if (confirmed && actionConfirm) {
          actionConfirm();
        }
      });
  }
}
