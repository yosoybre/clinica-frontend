import { Component, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AdmissionHttpService } from '../../../dashboard-admissions/services/admission-http.service';
import { FormModalComponent } from '../../../shared/components/form-modal/form-modal.component';
import { Role } from '../../../core/enums/role.enum';
import { CommonModule } from '@angular/common';
import { MatRadioModule } from '@angular/material/radio';
import { ROLES } from '../../../core/catalogs/roles.catalog';
import { FormsModule, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormResponse } from '../../../shared/models/form-response.model';
import { AuthService } from '../../../auth/services/auth.service';
import { lastValueFrom } from 'rxjs';
import { SnackbarService } from '../../../shared/services/snackbar.service';

@Component({
  selector: 'app-assign-role-modal',
  standalone: true,
  imports: [
    CommonModule,
    MatRadioModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './assign-role-modal.component.html',
  styleUrl: './assign-role-modal.component.css',
})
export class AssignRoleModalComponent implements OnInit {
  data = inject(MAT_DIALOG_DATA);
  authService = inject(AuthService);
  protected snackbarService = inject(SnackbarService);
  dialogRef = inject(MatDialogRef<FormModalComponent>);
  private fb = inject(FormBuilder);
  currentRoles: Role[] = [];
  rolesCatalog = ROLES;
  roleSelected!: Role;
  personId!: string;
  formResponse!: FormResponse;

  ngOnInit(): void {
    const { currentRoles, personId } = this.data;
    this.currentRoles = currentRoles;
    this.personId = personId;
  }

  get filteredRoles(): {role: Role, label:string}[] {
    return this.rolesCatalog.filter(role => !this.currentRoles.includes(role.role));
  }

  onCloseClick() {
    this.dialogRef.close(this.formResponse);
  }

  async onAssignClick() {
    if (this.roleSelected) {
      this.authService.isLoading = true;
      try {
        const res = await lastValueFrom(
          this.authService.assignRole(this.personId, this.roleSelected),
        );
        //this.formResponse = res;
        // @ts-ignore
        this.formResponse = {
          status: true,
          message: res.message,
          data: res.data,
        };
        this.snackbarService.openSnackBar(
          res.message as string,
          'OK',
          'success',
        );
        this.onCloseClick();
        // @ts-ignore
      } catch (e) {
        // @ts-ignore
        const message =  e?.error?.message || 'No fue posible realizar la asignación';
        this.snackbarService.openSnackBar(message, 'OK', 'error');
      }
      this.authService.isLoading = false;
    }
  }
}
