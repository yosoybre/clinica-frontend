import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Role } from '../../../core/enums/role.enum';
import { CommonModule } from '@angular/common';
import { MatTooltip } from '@angular/material/tooltip';

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [CommonModule, MatTooltip],
  templateUrl: './roles.component.html',
  styleUrls: ['./roles.component.css'],
})
export class RolesComponent implements OnChanges {
  @Input() roles: Role[] = [];
  @Input() maxRoles: number = 5; // Cantidad máxima de roles a mostrar
  @Input() order: Role[] = []; // Opcional: orden de roles a mostrar

  displayedRoles: string[] = [];
  hiddenCount: number = 0;

  private roleColors: { [key in Role]: { color: string; label: string } } = {
    [Role.Admin]: { color: 'bg-danger', label: 'Admin' },
    [Role.User]: { color: 'bg-primary', label: 'Usuario' },
    [Role.Patient]: {color: 'badge-patient', label: 'Paciente'},
    [Role.Doctor]: {color: 'badge-doctor', label: 'Médico'},
    [Role.Receptionist]: {color: 'badge-receptionist', label: 'Receptionista'},
    [Role.Nurse]: {color: 'badge-nurse', label: 'Enfermero/a'},
  };

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.updateRoles();
    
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
    return hiddenRoles.map(role => this.getRoleLabel(role)).join(', '); // Convierte a labels
  }
}
