import { AbstractControl, AsyncValidatorFn } from '@angular/forms';
import { timer } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { AuthService } from '../../auth/services/auth.service';

export function userCodeValidator(authService: AuthService): AsyncValidatorFn {
  return (control: AbstractControl) => {
    return timer(500).pipe(
      switchMap(() =>
        authService
          .validateCode(control.value)
          .pipe(
            map((result: { valid: boolean }) =>
              !result.valid ? { invalidCode: true } : null,
            ),
          ),
      ),
    );
  };
}
