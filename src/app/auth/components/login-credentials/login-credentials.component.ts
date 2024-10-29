import { Component, inject } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { lastValueFrom } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-login-credentials',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './login-credentials.component.html',
  styleUrl: './login-credentials.component.css',
})
export class LoginCredentialsComponent {
  loginForm: FormGroup;
  loading = false;

  private authService = inject(AuthService);
  private _snackBar = inject(MatSnackBar);

  constructor(private formBuilder: FormBuilder) {
    // Inicializar el formulario
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]], // Valida que el código tenga 6 dígitos
      password: ['', [Validators.required]], // Valida que el código tenga 6 dígitos
    });
  }

  ngOnInit(): void {}

  async onSubmit(): Promise<void> {
    if (this.loginForm.valid) {
      this.loading = true;

      const data = {
        ...this.loginForm.value,
        method: 'credentials',
      };

      try {
        const res = await lastValueFrom(this.authService.login(data));
      } catch (e) {
        // @ts-ignore
        const message = e?.error?.message || 'No fue posible iniciar sesión';
        this.openSnackBar(message, 'OK');
      }

      this.loading = false;
    }
  }

  private openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action, {
      horizontalPosition: 'right',
      verticalPosition: 'top',
      duration: 5000,
    });
  }
}
