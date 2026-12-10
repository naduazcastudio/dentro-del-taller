import { HttpErrorResponse } from '@angular/common/http';
import { mensajeDeError, rutaSegura } from './mensajes-error';

describe('mensajes de error del acceso', () => {
  it('muestra el primer mensaje de validación de Laravel', () => {
    const error = new HttpErrorResponse({
      status: 422,
      error: { errors: { email: ['El correo o la contraseña no son correctos.'] } },
    });
    expect(mensajeDeError(error)).toBe('El correo o la contraseña no son correctos.');
  });

  it('explica el bloqueo por demasiados intentos', () => {
    expect(mensajeDeError(new HttpErrorResponse({ status: 429 }))).toContain('demasiados intentos');
  });

  it('solo acepta rutas internas para volver tras iniciar sesión', () => {
    expect(rutaSegura('/mi-cuenta')).toBe('/mi-cuenta');
    expect(rutaSegura('https://otra-web.com')).toBeNull();
    expect(rutaSegura('//otra-web.com')).toBeNull();
  });
});
