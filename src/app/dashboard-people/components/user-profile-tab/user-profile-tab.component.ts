import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { lastValueFrom, Subject, Subscription, takeUntil } from 'rxjs';
import { Role } from '../../../core/enums/role.enum';
import { Person } from '../../../shared/models/person.model';
import { RoleTabHandler } from '../../../core/classes/role-tab-handler.class';
import { CommonModule } from '@angular/common';
import { TableEmptyComponent } from '../../../shared/components/table-empty/table-empty.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { User } from '../../../shared/models/user.model';
import { MatDividerModule } from '@angular/material/divider';
import { LoginMethodsComponent } from '../../../shared/components/login-methods/login-methods.component';
import {
  MatSlideToggleChange,
  MatSlideToggleModule,
} from '@angular/material/slide-toggle';
import { ConfirmationDialogService } from '../../../shared/services/confirmation-dialog.service';
import { LoginMethodsFormModalComponent } from '../login-methods-form-modal/login-methods-form-modal.component';
import { LoginCredentialsFormModalComponent } from '../login-credentials-form-modal/login-credentials-form-modal.component';
import { AuthService } from '../../../auth/services/auth.service';
import { FormsModule } from '@angular/forms';
import { LoginCodeFormModalComponent } from '../login-code-form-modal/login-code-form-modal.component';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';

@Component({
  selector: 'app-user-profile-tab',
  standalone: true,
  imports: [
    CommonModule,
    TableEmptyComponent,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    LoginMethodsComponent,
    MatSlideToggleModule,
    FormsModule,
    HasRoleDirective
  ],
  templateUrl: './user-profile-tab.component.html',
  styleUrl: './user-profile-tab.component.css',
})
export class UserProfileTabComponent
  extends RoleTabHandler<User>
  implements OnInit, OnChanges, OnDestroy
{
  @Input()
  set person(value: Person) {
    this.mainPerson = value;
  }

  @Output() roleCompletion = new EventEmitter<boolean>();

  private roleSubscription!: Subscription;
  private destroy$ = new Subject<void>();

  private readonly authService = inject(AuthService);

  showCode = false;

  activatedStatus = false;

  constructor(private confirmationDialogService: ConfirmationDialogService) {
    super(Role.User);
  }

  ngOnInit(): void {
    this.roleSubscription = this.roleCompletion$.subscribe((isComplete) => {
      this.roleCompletion.emit(isComplete);
      if (isComplete) {
        this.setActivationStatus();
      }
    });
  }

  ngOnChanges({ person }: SimpleChanges): void {
    if (person && this.mainPerson) {
      this.getRelation();
    }
  }

  ngOnDestroy(): void {
    if (this.roleSubscription) {
      this.roleSubscription.unsubscribe();
    }
    this.destroy$.next();
    this.destroy$.complete();
    this.subscriptions.forEach((subscription) => subscription.unsubscribe());
  }

  private setActivationStatus(): void {
    this.activatedStatus = this.roleData.status === 'activated';
  }

  toggleCodeVisibility() {
    this.showCode = !this.showCode;
  }
  isChangingStatus = false;

  askForUserStatusChange(toggle: MatSlideToggleChange) {
    toggle.source.checked = !toggle.source.checked;
    // Set isChangingStatus to true to block immediate change
    this.isChangingStatus = true;
    this.openConfirmation(
      this.roleData.status === 'activated'
        ? '¿Desactivar Usuario?'
        : 'Activar Usuario?',
      this.roleData.status === 'activated'
        ? 'Al confirmar esta acción el usuario seguirá existiendo pero no podrá ingresar al sistema.'
        : 'Al confirmar esta acción el usuario podrá ingresar al sistema.',
      `${this.roleData.status === 'activated' ? 'Sí, desactivar' : 'Sí, activar'}`,
      'Cancelar',
      async () => {
        // Confirmed, apply status change and allow toggle
        await this.changeStatus(toggle);
        this.isChangingStatus = false;
      },
      () => {
        // Canceled, revert toggle back to previous state
        toggle.source.checked = !toggle.checked;
        this.isChangingStatus = false;
      },
    );
  }

  private async changeStatus(toggle: MatSlideToggleChange) {
    this.authService.isLoading = true;

    try {
      const res = await lastValueFrom(
        this.authService.changeActivation(this.roleData._id),
      );
      this.snackbarService.openSnackBar(res.message, 'OK', 'success');
      this.activatedStatus = res.data.status === 'activated';
      this.roleData.status = res.data.status;
      toggle.source.checked = !toggle.source.checked;
    } catch (e) {
      // @ts-ignore
      const message = e?.error?.message || 'No fue posible cambiar el status';
      this.snackbarService.openSnackBar(message, 'OK', 'error');
    } finally {
      this.authService.isLoading = false;
      this.isChangingStatus = false;
    }
  }

  openConfirmation(
    title: string,
    message: string,
    confirmText: string,
    cancelText: string,
    actionConfirm?: () => any,
    p0?: () => void,
  ): void {
    this.confirmationDialogService
      .confirm({
        title,
        message,
        confirmText,
        cancelText,
      }).pipe(takeUntil(this.destroy$))
      .subscribe((confirmed) => {
        if (confirmed && actionConfirm) {
          actionConfirm();
        }
      });
  }

  openAccessMethodsModal() {
    const dialogRef = this.dialog.open(LoginMethodsFormModalComponent, {
      data: {
        user: this.roleData,
      },
      width: '500px',
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      if (result?.status) {
        this.getRelation();
      }
    });
  }

  openLoginCodeModal() {
    const dialogRef = this.dialog.open(LoginCodeFormModalComponent, {
      data: {
        user: this.roleData,
      },
      width: '500px',
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      if (result?.status) {
        this.getRelation();
      }
    });
  }

  openLoginCredentialsModal() {
    const dialogRef = this.dialog.open(LoginCredentialsFormModalComponent, {
      data: {
        user: this.roleData,
      },
      width: '500px',
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe((result) => {
      if (result?.status) {
        this.getRelation();
      }
    });
  }
}
