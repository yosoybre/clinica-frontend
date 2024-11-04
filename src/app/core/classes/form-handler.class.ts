import { EventEmitter, inject, Output } from '@angular/core';
import { FormResponse } from '../../shared/models/form-response.model';
import { Observable } from 'rxjs/internal/Observable';
import { ActivatedRoute, Router } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { BehaviorSubject, lastValueFrom, Subscription } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackbarService } from '../../shared/services/snackbar.service';
import { PersonHttpService } from '../../dashboard-people/services/person-http.service';
import { Role } from '../enums/role.enum';
import { ConfirmationDialogService } from '../../shared/services/confirmation-dialog.service';

export class FormHandler<T> {
  resourceId!: string;
  subResourceId?: string;
  role!: Role | 'person';
  roleData!: T;

  public form!: FormGroup;
  public isEdition = false

  protected snackbarService = inject(SnackbarService);
  protected personService = inject(PersonHttpService);
  protected confirmationDialogService = inject(ConfirmationDialogService)

  protected formResponse$ = new BehaviorSubject<FormResponse | null>(null);
  protected roleDataFound$ = new BehaviorSubject<T | null>(null)
  protected formResponseSubscription!: Subscription;
  protected roleDataSubscription!: Subscription;

  constructor(
    private service: any,
    protected route: ActivatedRoute,
    protected router: Router
  ) {}

  get isLoading(): boolean {
    return this.service.isLoading;
  }

  protected init(role: Role | 'person') {
    this.role = role;
    this.form?.get('person_id')?.setValue(this.resourceId);
    if(role === 'person') {
      this.getPerson();
    } else {
      this.getRelation()
    }
  }

  async onSubmit() {
    if (this.form.valid) {
      try {
        const res = await lastValueFrom(
          this.isEdition
            ? this.service.update(this.subResourceId, this.form.value)
            : this.service.create(this.form.value)
        );
        // @ts-ignore
        this.snackbarService.openSnackBar(res.message as string,
          'OK',
          'success'
        );
        // @ts-ignore
        this.formResponse$.next({ ...res, status: true });
      } catch (e) {
        // @ts-ignore
        const message =  e?.error?.message || (this.isEdition ? 'No fue posible realizar la edición': 'No fue posible realizar el registro');
        this.snackbarService.openSnackBar(message, 'OK', 'error');
        this.formResponse$.next({ status: false });
      }
    }
  }

  protected async getRelation() {
    try {
      const roleData = await lastValueFrom(
        this.personService.getRelation(this.resourceId, this.role as Role)
      );
      this.roleData = roleData;
      this.roleDataFound$.next(roleData);
      this.isEdition = true;
      this.subResourceId = roleData._id;
    } catch (e) {
      this.roleDataFound$.next(null);
      this.isEdition = false;
    }
  }

  private async getPerson(): Promise<void> {
    try {
      const roleData = await lastValueFrom(
        this.personService.getById(this.resourceId)
      );
      this.roleData = roleData as T;
      this.roleDataFound$.next(roleData as T);
      this.isEdition = true;
      this.subResourceId = roleData._id;
    } catch (e) {
      this.roleDataFound$.next(null);
      this.isEdition = false;
    }
  }

  onOmitClicked() {
    this.openConfirmation(
      '¿Omitir registro?',
      'Puede agregar los datos más adelante en el perfil de la persona. Para un correcto funcionamiento se recomienda completar el registro.',
      'Sí, omitir',
      'Voy a completarlo',
      this.goToProfile
    );
  }

  protected goToProfile = () => {
    this.router.navigate([
      'dashboard',
      'people',
      this.resourceId,
      'detail',
    ]);
    
  }

  openConfirmation(
    title: string,
    message: string,
    confirmText: string,
    cancelText: string,
    actionConfirm: () => any
  ): void {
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
      });
  }

}
