import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from '../services/auth.service';

/**
 * Rutas que requieren sesión. Sin sesión, lleva a /entrar y recuerda adónde se quería ir.
 * Mejora la experiencia, no sirvecomo proteccion (auth:sanctum).
 */
export const authGuard: CanActivateFn = (_ruta, estado) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth
    .cargarUsuario()
    .pipe(
      map((usuario) =>
        usuario ? true : router.createUrlTree(['/entrar'], { queryParams: { volver: estado.url } }),
      ),
    );
};

/** Rutas solo para la administradora. La API lo vuelve a comprobar*/
export const adminGuard: CanActivateFn = (_ruta, estado) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.cargarUsuario().pipe(
    map((usuario) => {
      if (!usuario) return router.createUrlTree(['/entrar'], { queryParams: { volver: estado.url } });
      return usuario.rol === 'admin' ? true : router.createUrlTree(['/mi-cuenta']);
    }),
  );
};
