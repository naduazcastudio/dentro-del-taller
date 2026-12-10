import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { AuthService } from '../services/auth.service';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  let http: HttpClient;
  let control: HttpTestingController;
  const cerrarSesionLocal = vi.fn();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { token: () => 'abc', cerrarSesionLocal } },
      ],
    });
    http = TestBed.inject(HttpClient);
    control = TestBed.inject(HttpTestingController);
  });

  it('añade el token a las peticiones a nuestra API', () => {
    http.get(`${environment.apiUrl}/yo`).subscribe();
    const peticion = control.expectOne(`${environment.apiUrl}/yo`);
    expect(peticion.request.headers.get('Authorization')).toBe('Bearer abc');
    peticion.flush({});
  });

  it('no envía el token a otros dominios', () => {
    http.get('https://otra-web.com/datos').subscribe();
    const peticion = control.expectOne('https://otra-web.com/datos');
    expect(peticion.request.headers.has('Authorization')).toBe(false);
    peticion.flush({});
  });

  it('si la API responde 401 cierra la sesión', () => {
    http.get(`${environment.apiUrl}/yo`).subscribe({ error: () => undefined });
    control.expectOne(`${environment.apiUrl}/yo`).flush(null, { status: 401, statusText: 'Unauthorized' });
    expect(cerrarSesionLocal).toHaveBeenCalled();
  });
});
