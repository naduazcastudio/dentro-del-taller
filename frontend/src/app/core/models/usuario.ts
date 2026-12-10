/** El rol de visitante no existe como dato: es quien no ha iniciado sesión. */
export type Rol = 'cliente' | 'admin';

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: Rol;
  aceptaComunicaciones: boolean;
}

/** Respuesta de /api/login y /api/registro. */
export interface RespuestaSesion {
  token: string;
  usuario: Usuario;
}

export interface DatosRegistro {
  nombre: string;
  email: string;
  password: string;
  password_confirmation: string;
  aceptaComunicaciones: boolean;
}
