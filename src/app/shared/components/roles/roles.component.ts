import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
} from '@angular/core';
import { Role } from '../../../core/enums/role.enum';
import { CommonModule } from '@angular/common';
import { MatTooltip } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ConfirmationDialogService } from '../../services/confirmation-dialog.service';
import { AuthService } from '../../../auth/services/auth.service';
import { lastValueFrom, Subject, takeUntil } from 'rxjs';
import { SnackbarService } from '../../services/snackbar.service';
import { HasRoleDirective } from '../../../auth/directives/has-role.directive';

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [CommonModule, MatTooltip, MatButtonModule, MatIconModule, HasRoleDirective],
  templateUrl: './roles.component.html',
  styleUrls: ['./roles.component.css'],
})
export class RolesComponent implements OnChanges, OnDestroy {
  @Input() roles: Role[] = [];
  @Input() maxRoles: number = 5; // Cantidad máxima de roles a mostrar
  @Input() order: Role[] = []; // Opcional: orden de roles a mostrar
  @Input() canDelete = false;
  @Input() personId!: string;
  private destroy$ = new Subject<void>();


  @Output() roleRemoved = new EventEmitter<boolean>();

  displayedRoles: string[] = [];
  hiddenCount: number = 0;

  protected confirmationDialogService = inject(ConfirmationDialogService);
  protected snackbarService = inject(SnackbarService);
  protected authService = inject(AuthService);

  private roleColors: { [key in Role]: { color: string; label: string } } = {
    [Role.Admin]: { color: 'bg-danger', label: 'Admin' },
    [Role.User]: { color: 'bg-primary', label: 'Usuario' },
    [Role.Patient]: { color: 'badge-patient', label: 'Paciente' },
    [Role.Doctor]: { color: 'badge-doctor', label: 'Médico' },
    [Role.Receptionist]: {
      color: 'badge-receptionist',
      label: 'Receptionista',
    },
    [Role.Nurse]: { color: 'badge-nurse', label: 'Enfermero/a' },
    [Role.Cashier]: { color: 'badge-cashier', label: 'Cajero/a' },
    [Role.CEUCONDI]: {color: 'badge-ceucondi', label: 'CEUCONDI'}
  };

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    this.updateRoles();
  }

  ngOnDestroy(): void {
    // Completa el Subject para liberar las suscripciones pendientes
    this.destroy$.next();
    this.destroy$.complete();
  }

  private updateRoles(): void {
    const sortedRoles = this.order?.length
      ? this.roles.sort((a, b) => this.order.indexOf(a) - this.order.indexOf(b))
      : this.roles;

    this.displayedRoles = sortedRoles.slice(0, this.maxRoles);
    this.hiddenCount =
      sortedRoles.length > this.maxRoles
        ? sortedRoles.length - this.maxRoles
        : 0;
  }

  getRoleColor(role: string): string {
    return this.roleColors[role as Role]?.color || 'bg-secondary'; // Color por defecto
  }

  getRoleLabel(role: string): string {
    return this.roleColors[role as Role]?.label || 'Desconocido'; // Label por defecto
  }

  getHiddenRolesLabels(): string {
    const hiddenRoles = this.roles.slice(this.maxRoles); // Obtiene los roles ocultos
    return hiddenRoles.map((role) => this.getRoleLabel(role)).join(', '); // Convierte a labels
  }

  openDeleteConfirmation(role: string): void {
    this.confirmationDialogService
      .confirm({
        title: '¿Eliminar rol?',
        message: '¿Desea eliminar el rol a la persona?',
        confirmText: 'Sí, eliminar',
        cancelText: 'Cancelar',
      })
      .pipe(takeUntil(this.destroy$))
      .subscribe(async (confirmed) => {
        if (confirmed) {
          try {
            await lastValueFrom(
              this.authService.unassignRole(this.personId, role as Role),
            );
            this.snackbarService.openSnackBar(
              'Rol eliminado con éxito',
              'success',
            );
            this.roleRemoved.emit(true);
          } catch (e) {
            this.snackbarService.openSnackBar(
              'No fue posible eliminar el rol',
              'error',
            );
          }
        }
      });
  }
}
