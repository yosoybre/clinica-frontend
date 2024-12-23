import { Role } from '../enums/role.enum';

export const ROLES: { role: Role; label: string }[] = [
  { role: Role.Admin, label: 'Admin' },
  { role: Role.User, label: 'Usuario' },
  { role: Role.Patient, label: 'Paciente' },
  { role: Role.Doctor, label: 'Médico' },
  { role: Role.Receptionist, label: 'Recepcionista' },
  { role: Role.Nurse, label: 'Enfermero/a' },
  { role: Role.Cashier, label: 'Cajero/a' },
  { role: Role.CEUCONDI, label: 'CEUCONDI' },
];
