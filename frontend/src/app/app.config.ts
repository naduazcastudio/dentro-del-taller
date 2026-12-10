import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import localeEs from '@angular/common/locales/es';
import {
  ApplicationConfig,
  inject,
  LOCALE_ID,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { AuthService } from './core/services/auth.service';

// Formatos en español: «25,00 €», «domingo, 13 de diciembre».
registerLocaleData(localeEs);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // withComponentInputBinding: los parámetros de la URL (p. ej. :slug) llegan como inputs.
    provideRouter(routes, withComponentInputBinding()),
    // El interceptor añade el token de sesión a cada petición a la API.
    provideHttpClient(withFetch(), withInterceptors([authInterceptor])),
    { provide: LOCALE_ID, useValue: 'es' },
    // Al arrancar, si hay un token guardado se recuperan los datos de la cuenta.
    provideAppInitializer(() => inject(AuthService).cargarUsuario()),
  ],
};
