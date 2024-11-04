import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { Subscription } from 'rxjs';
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
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ConfirmationDialogService } from '../../../shared/services/confirmation-dialog.service';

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

  showCode = false;

  constructor(
    private confirmationDialogService: ConfirmationDialogService,

  ) {
    super(Role.User);
  }

  ngOnInit(): void {
    this.roleSubscription = this.roleCompletion$.subscribe((isComplete) => {
      this.roleCompletion.emit(isComplete);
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
  }

  toggleCodeVisibility() {
    this.showCode = !this.showCode;
  }

  askForUserStatusChange() {
    this.openConfirmation(
      this.roleData.status === 'activated' ? '¿Desactivar Usuario?' : 'Activar Usuario?',
      this.roleData.status === 'activated' ? 'Al confirmar esta acción el usuario seguirá existiendo pero no podrá ingresar al sistema.' : 'Al confirmar esta acción el usuario podrá ingresar al sistema.',

      `${this.roleData.status === 'activated' ? 'Sí, desactivar': 'Sí, activar'}`,
      'Cancelar',
      this.changeStatus
    );
  }

  changeStatus = () => {
    // TODO
  };

  openConfirmation(
    title: string,
    message: string,
    confirmText: string,
    cancelText: string,
    actionConfirm?: () => any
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
