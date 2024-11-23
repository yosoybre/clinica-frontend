import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { LOGIN_METHODS } from '../../../shared/constants/login-methods.constant';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormResponse } from '../../../shared/models/form-response.model';
import { AuthService } from '../../../auth/services/auth.service';
import { lastValueFrom } from 'rxjs';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { User } from '../../../shared/models/user.model';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login-methods-form-modal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatOptionModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './login-methods-form-modal.component.html',
  styleUrl: './login-methods-form-modal.component.css',
})
export class LoginMethodsFormModalComponent implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly dialogRef = inject(
    MatDialogRef<LoginMethodsFormModalComponent>,
  );
  private readonly authService = inject(AuthService);
  private readonly snackbarService = inject(SnackbarService);
  private readonly data = inject(MAT_DIALOG_DATA);

  public isLoading = false;
  public formResponse!: FormResponse;
  public loginMethods = LOGIN_METHODS;
  public user!: User;

  public form = this.formBuilder.group({
    login_methods: ['', [Validators.required]],
  });

  ngOnInit(): void {
    this.user = this.data?.user;
    // @ts-ignore
    this.form.get('login_methods')?.setValue(this.user.login_methods);
  }

  async onSubmit(): Promise<void> {
    if (this.form.valid) {
      this.isLoading = true;

      try {
        const res = await lastValueFrom(
          this.authService.updateLoginMethods(this.user._id, this.form.value),
        );
        this.snackbarService.openSnackBar(res.message, 'OK', 'success');
        this.formResponse = {status: true, message: res.message};
        this.closeModal();
      } catch (e) {
        // @ts-ignore
        const message = e?.error?.message || 'No fue posible modificar los métodos de acceso';
        this.snackbarService.openSnackBar(message, 'OK', 'error');
      }
      this.isLoading = false;
    }
  }

  closeModal() {
    this.dialogRef.close(this.formResponse);
  }
}
