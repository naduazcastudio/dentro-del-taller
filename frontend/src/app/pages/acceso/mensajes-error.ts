import { HttpErrorResponse } from '@angular/common/http';

/** Convierte un error de la API en un mensaje comprensible para la persona usuaria. */
export function mensajeDeError(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) return 'No se ha podido conectar con el servidor. Comprueba tu conexión.';
    if (error.status === 429) return 'Has hecho demasiados intentos. Espera un minuto y vuelve a probar.';
    if (error.status === 422) {
      // Laravel devuelve { errors: { campo: ['mensaje', …] } }
      const errores = error.error?.errors as Record<string, string[]> | undefined;
      const primero = errores ? Object.values(errores)[0]?.[0] : undefined;
      if (primero) return primero;
    }
  }
  return 'Ha ocurrido un error inesperado. Inténtalo de nuevo.';
}

/** Evita redirigir fuera de la aplicación con ?volver=https://otra-web… */
export function rutaSegura(ruta: string | undefined): string | null {
  return ruta && ruta.startsWith('/') && !ruta.startsWith('//') ? ruta : null;
}
