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
import { ApiService } from '../../../../services/api/api.service';
import { lastValueFrom } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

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

  private apiService = inject(ApiService);
  private _snackBar = inject(MatSnackBar);

  constructor(private formBuilder: FormBuilder) {
    // Inicializar el formulario
    this.loginForm = this.formBuilder.group({
      code: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]], // Valida que el código tenga 6 dígitos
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
        await lastValueFrom(this.apiService.post('auth/login', data));
      } catch (e) {
        this.openSnackBar('No fue posible iniciar sesión', 'OK');
      }

      this.loading = false;
    } else {
      console.log('Formulario no válido');
    }
  }


  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action);
  }
}
