import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { lastValueFrom } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';
import { SnackbarService } from '../../../shared/services/snackbar.service';

@Component({
  selector: 'app-login-code',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './login-code.component.html',
  styleUrl: './login-code.component.css',
})
export class LoginCodeComponent {
  loginForm: FormGroup;
  loading = false;

  private authService = inject(AuthService);
  private snackbarService = inject(SnackbarService);

  constructor(private formBuilder: FormBuilder) {
    // Inicializar el formulario
    this.loginForm = this.formBuilder.group({
      code: ['', [Validators.required]], // Valida que el código tenga 6 dígitos
    });
  }

  ngOnInit(): void {}

  async onSubmit(): Promise<void> {
    if (this.loginForm.valid) {
      this.loading = true;

      const data = {
        ...this.loginForm.value,
        method: 'code',
      };

      try {
        const res = await lastValueFrom(this.authService.login(data));
      } catch (e) {
        // @ts-ignore
        const message = e?.error?.message || 'No fue posible iniciar sesión';
        this.snackbarService.openSnackBar(message, 'OK', 'error');
      }

      this.loading = false;
    }
  }

  
}
