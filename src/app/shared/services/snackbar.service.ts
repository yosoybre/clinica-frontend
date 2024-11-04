import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {
  private _snackBar = inject(MatSnackBar);

  constructor() { }

  public openSnackBar(
    message: string,
    action: string,
    type: 'error' | 'success' | 'info' = 'info'
  ) {
    this._snackBar.open(message, action, {
      horizontalPosition: 'right',
      verticalPosition: 'top',
      duration: 5000,
      panelClass: type === 'info' ? '' : `snackbar-${type}`,
    });
  }
}
