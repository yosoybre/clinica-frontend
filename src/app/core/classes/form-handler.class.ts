import { inject } from '@angular/core';
import { FormResponse } from '../../shared/models/form-response.model';
import { ActivatedRoute, Router } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { BehaviorSubject, lastValueFrom, Subscription } from 'rxjs';
import { SnackbarService } from '../../shared/services/snackbar.service';
import { ConfirmationDialogService } from '../../shared/services/confirmation-dialog.service';

export class FormHandler<T> {
  resourceId!: string;
  data!: T;

  public form!: FormGroup;
  public isEdition = false;

  protected snackbarService = inject(SnackbarService);
  protected confirmationDialogService = inject(ConfirmationDialogService);
  protected formResponse$ = new BehaviorSubject<FormResponse | null>(null);
  protected subscriptions: Subscription[] = [];

  protected dataFound$ = new BehaviorSubject<T | null>(null);

  constructor(
    private service: any,
    protected route: ActivatedRoute,
    protected router: Router,
  ) {}

  get isLoading(): boolean {
    return this.service.isLoading;
  }

  protected init() {
    this.form?.get('person_id')?.setValue(this.resourceId);
    if (this.resourceId) {
      this.getResource();
    }
  }

  async onSubmit() {
    if (this.form.valid) {
      try {
        const res = await lastValueFrom(
          this.isEdition
            ? this.service.update(this.resourceId, this.form.value)
            : this.service.create(this.form.value),
        );
        // @ts-ignore
        this.snackbarService.openSnackBar(res.message as string,
          'OK',
          'success',
        );
        // @ts-ignore
        this.formResponse$.next({ ...res, status: true });
      } catch (e: any) {
        // @ts-ignore
        const message =
          e?.error?.message ||
          (this.isEdition
            ? 'No fue posible realizar la edición'
            : 'No fue posible realizar el registro');
        this.snackbarService.openSnackBar(message, 'OK', 'error');
        this.formResponse$.next({ status: false });
      }
    }
  }

  protected async getResource() {
    try {
      const data = await lastValueFrom(this.service.getById(this.resourceId));
      this.dataFound$.next(data as T);
      this.isEdition = true;
    } catch (e) {
      this.dataFound$.next(null);
      this.isEdition = false;
    }
  }

  onOmitClicked() {
    this.openConfirmation(
      '¿Omitir registro?',
      'Puede agregar los datos más adelante en el perfil de la persona. Para un correcto funcionamiento se recomienda completar el registro.',
      'Sí, omitir',
      'Voy a completarlo',
      this.goToProfile,
    );
  }

  protected goToProfile = () => {
    this.router.navigate(['dashboard', 'rooms', this.resourceId, 'detail']);
  };

  openConfirmation(
    title: string,
    message: string,
    confirmText: string,
    cancelText: string,
    actionConfirm: () => any,
  ): void {
    this.subscriptions.push(
      this.confirmationDialogService
        .confirm({
          title,
          message,
          confirmText,
          cancelText,
        })
        .subscribe((confirmed) => {
          if (confirmed && actionConfirm) {
            actionConfirm();
          }
        }),
    );
  }
}
