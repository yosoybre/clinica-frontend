export type LoginMethodType = 'code' | 'credentials'

export interface User {
    _id: string; // El identificador único del usuario
    person_id: string; // El identificador de la persona asociada al usuario
    email: string; // El correo electrónico del usuario
    login_methods: LoginMethodType[]; // Métodos de inicio de sesión disponibles
    status: string; // El estado del usuario (por ejemplo, activado, desactivado)
  }