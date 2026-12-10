import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from '../services/auth.service';

/**
 * Añade el token a las peticiones dirigidas a nuestra API.
 * Si la API responde 401 (token caducado o revocado), cierra la sesión.
 */
export const authInterceptor: HttpInterceptorFn = (peticion, siguiente) => {
  const auth = inject(AuthService);
  const token = auth.token();
  const esNuestraApi = peticion.url.startsWith(environment.apiUrl);

  const conToken =
    token && esNuestraApi
      ? peticion.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : peticion;

  return siguiente(conToken).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && esNuestraApi && token) {
        auth.cerrarSesionLocal();
      }
      return throwError(() => error);
    }),
  );
};
