import { EventEmitter, inject, Output } from '@angular/core';
import { FormResponse } from '../../shared/models/form-response.model';
import { Observable } from 'rxjs/internal/Observable';
import { ActivatedRoute, Router } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { BehaviorSubject, lastValueFrom } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

export class FormHandler<T> {
  resourceId!: string;

  public form!: FormGroup;

  private _snackBar = inject(MatSnackBar);

  protected formResponse$ = new BehaviorSubject<FormResponse | null>(null);

  constructor(
    private service: {
      create: (item: T) => Observable<any>;
      isLoading: boolean;
      totalItems: number;
    },
    protected route: ActivatedRoute,
    protected router: Router
  ) {}

  get isLoading(): boolean {
    return this.service.isLoading;
  }

  async onSubmit() {
    if (this.form.valid) {
      try {
        const res = await lastValueFrom(this.service.create(this.form.value));
        // @ts-ignore
        this.openSnackBar(res.message as string);
        this.formResponse$.next({ ...res, status: true });
      } catch (e) {
        // @ts-ignore
        const message = e?.error?.message || 'No fue posible realizar el registro';
        this.openSnackBar(message, 'OK');
        this.formResponse$.next({ status: false });
      }
    }
  }

  private openSnackBar(message: string, action = 'OK') {
    this._snackBar.open(message, action, {
      horizontalPosition: 'right',
      verticalPosition: 'top',
      duration: 5000,
    });
  }
}
