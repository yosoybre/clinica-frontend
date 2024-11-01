import { LoginMethod } from "../models/login-method.model";

export const LOGIN_METHODS: LoginMethod[] = [
    {
      label: 'Código de acceso',
      value: 'code',
      description:
        'Código único de 6 dígitos con el que el usuario puede iniciar sesión',
    },
    {
      label: 'Correo y contraseña',
      value: 'credentials',
      description:
        'El usuario puede ingresar con un usuario y contraseña definidos',
    },
  ];