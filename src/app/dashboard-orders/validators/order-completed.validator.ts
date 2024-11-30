import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const orderCompleted: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const products = control.get('products')?.value || [];
  const analysis = control.get('analysis')?.value || [];

  // Verifica que al menos uno tenga elementos
  if (products.length === 0 && analysis.length === 0) {
    return { atLeastOneRequired: true }; // Error si ambos están vacíos
  }
  return null; // Sin error
};
