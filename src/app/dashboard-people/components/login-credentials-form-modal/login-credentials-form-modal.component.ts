import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { lastValueFrom } from 'rxjs';
import { AuthService } from '../../../auth/services/auth.service';
import { LOGIN_METHODS } from '../../../shared/constants/login-methods.constant';
import { FormResponse } from '../../../shared/models/form-response.model';
import { User } from '../../../shared/models/user.model';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { LoginMethodsFormModalComponent } from '../login-methods-form-modal/login-methods-form-modal.component';

@Component({
  selector: 'app-login-credentials-form-modal',
  standalone: true,
  imports: [CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatOptionModule,
    MatSelectModule,
    MatButtonModule],
  templateUrl: './login-credentials-form-modal.component.html',
  styleUrl: './login-credentials-form-modal.component.css'
})
export class LoginCredentialsFormModalComponent  implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly dialogRef = inject(
    MatDialogRef<LoginMethodsFormModalComponent>,
  );
  private readonly authService = inject(AuthService);
  private readonly snackbarService = inject(SnackbarService);
  private readonly data = inject(MAT_DIALOG_DATA);

  public isLoading = false;
  public formResponse!: FormResponse;
  public user!: User;

  public form = this.formBuilder.group({
    password: ['', [Validators.required]],
  });

  ngOnInit(): void {
    this.user = this.data?.user;
  }

  async onSubmit(): Promise<void> {
    if (this.form.valid) {
      this.isLoading = true;

      try {
        const res = await lastValueFrom(
          this.authService.updatePassword(this.user._id, this.form.value),
        );
        this.snackbarService.openSnackBar(res.message, 'OK', 'success');
        this.formResponse = {status: true, message: res.message};
        this.closeModal();
      } catch (e) {
        // @ts-ignore
        const message = e?.error?.message || 'No fue posible modificar la contraseña';
        this.snackbarService.openSnackBar(message, 'OK', 'error');
      }
      this.isLoading = false;
    }
  }

  closeModal() {
    this.dialogRef.close(this.formResponse);
  }
}
