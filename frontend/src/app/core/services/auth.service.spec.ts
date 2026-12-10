import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let auth: AuthService;
  let http: HttpTestingController;
  const usuario = { id: 1, nombre: 'Marta', email: 'marta@x.test', rol: 'cliente', aceptaComunicaciones: false };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    auth = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('al iniciar sesión guarda el token y el usuario', () => {
    auth.login('marta@x.test', 'clave1234').subscribe();
    http.expectOne(`${environment.apiUrl}/login`).flush({ token: 'abc', usuario });

    expect(auth.haySesion()).toBe(true);
    expect(auth.usuario()?.nombre).toBe('Marta');
    expect(localStorage.getItem('dentro-del-taller.token')).toBe('abc');
  });

  it('al cerrar sesión borra el token aunque la API falle', () => {
    auth.login('marta@x.test', 'clave1234').subscribe();
    http.expectOne(`${environment.apiUrl}/login`).flush({ token: 'abc', usuario });

    auth.logout().subscribe();
    http.expectOne(`${environment.apiUrl}/logout`).flush(null, { status: 500, statusText: 'Error' });

    expect(auth.haySesion()).toBe(false);
    expect(localStorage.getItem('dentro-del-taller.token')).toBeNull();
  });
});
