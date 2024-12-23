import { Pipe, PipeTransform } from '@angular/core';
import { Role } from '../../core/enums/role.enum';

@Pipe({
  name: 'personType',
  standalone: true,
})
export class PersonTypePipe implements PipeTransform {
  private readonly personRole: Record<
    Role,
    { singular: string; plural: string }
  > = {
    [Role.Admin]: { singular: 'Administrador', plural: 'Administradores' },
    [Role.User]: { singular: 'Usuario', plural: 'Usuarios' },
    [Role.Patient]: { singular: 'Paciente', plural: 'Pacientes' },
    [Role.Doctor]: { singular: 'Médico', plural: 'Médicos' },
    [Role.Receptionist]: {
      singular: 'Recepcionista',
      plural: 'Recepcionistas',
    },
    [Role.Nurse]: { singular: 'Enfermero/a', plural: 'Enfermeros/as' },
    [Role.Cashier]: { singular: 'Cajero/a', plural: 'Cajeros/as' },
    [Role.CEUCONDI]: { singular: 'CEUCONDI', plural: 'CEUCONDI' },
  };

  transform(roles: Role[], isPlural: boolean = true): string {
    // Si hay más de un rol, retorna "Personas" para plural y "Persona" para singular
    if (roles.length > 1) {
      return isPlural ? 'Personas' : 'Persona';
    }

    // Si hay un solo rol, busca el nombre correspondiente en singular o plural
    const role = roles[0];
    const roleNames = this.personRole[role];
    return roleNames
      ? isPlural
        ? roleNames.plural
        : roleNames.singular
      : isPlural
      ? 'Personas'
      : 'Persona';
  }
}
