import { Role } from "../../core/enums/role.enum";

export interface Person {
    _id: string; // El identificador único de la persona
    name: string; // El nombre de la persona
    last_name: string; // El apellido de la persona
    second_last_name: string; // El segundo apellido de la persona
    date_of_birth: string; // La fecha de nacimiento en formato ISO
    roles: Role[]; // Una lista de roles asignados a la persona
    deleted: boolean; // Indica si la persona ha sido eliminada
    full_name: string;
    gender: 'male' | 'female',
    address?: string;
    phone?: string;
  }