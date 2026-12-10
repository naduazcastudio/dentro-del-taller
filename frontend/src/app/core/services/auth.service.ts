import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { catchError, finalize, map, Observable, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DatosRegistro, RespuestaSesion, Usuario } from '../models/usuario';

const CLAVE_TOKEN = 'dentro-del-taller.token';

/**
 * Sesión de la persona usuaria: token de Sanctum, datos de la cuenta y rol.
 * El token se guarda en localStorage para que la sesión sobreviva a una recarga.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly url = environment.apiUrl;

  private readonly _token = signal<string | null>(leerToken());
  private readonly _usuario = signal<Usuario | null>(null);

  /** Solo lectura desde fuera: únicamente este servicio cambia la sesión. */
  readonly token = this._token.asReadonly();
  readonly usuario = this._usuario.asReadonly();
  readonly haySesion = computed(() => this._token() !== null);
  readonly esAdmin = computed(() => this._usuario()?.rol === 'admin');

  login(email: string, password: string): Observable<Usuario> {
    return this.http
      .post<RespuestaSesion>(`${this.url}/login`, { email, password })
      .pipe(map((respuesta) => this.guardarSesion(respuesta)));
  }

  registro(datos: DatosRegistro): Observable<Usuario> {
    return this.http
      .post<RespuestaSesion>(`${this.url}/registro`, datos)
      .pipe(map((respuesta) => this.guardarSesion(respuesta)));
  }

  /** Invalida el token en el servidor y, pase lo que pase, cierra la sesión en el navegador. */
  logout(): Observable<void> {
    return this.http.post<void>(`${this.url}/logout`, {}).pipe(
      catchError(() => of(undefined)),
      finalize(() => this.cerrarSesionLocal()),
    );
  }

  /**
   * Recupera los datos de la cuenta a partir del token guardado.
   * Se llama al arrancar la aplicación y desde los guards.
   */
  cargarUsuario(): Observable<Usuario | null> {
    if (!this._token()) return of(null);
    if (this._usuario()) return of(this._usuario());

    return this.http.get<{ data: Usuario }>(`${this.url}/yo`).pipe(
      map((respuesta) => respuesta.data),
      tap((usuario) => this._usuario.set(usuario)),
      catchError(() => {
        this.cerrarSesionLocal();
        return of(null);
      }),
    );
  }

  /** Borra la sesión del navegador (p. ej. cuando el servidor responde 401). */
  cerrarSesionLocal(): void {
    this._token.set(null);
    this._usuario.set(null);
    try {
      localStorage.removeItem(CLAVE_TOKEN);
    } catch {
      // Sin acceso a localStorage: no hay nada que borrar.
    }
  }

  private guardarSesion({ token, usuario }: RespuestaSesion): Usuario {
    this._token.set(token);
    this._usuario.set(usuario);
    try {
      localStorage.setItem(CLAVE_TOKEN, token);
    } catch {
      // Si el navegador no deja guardar, la sesión dura hasta recargar.
    }
    return usuario;
  }
}

function leerToken(): string | null {
  try {
    return localStorage.getItem(CLAVE_TOKEN);
  } catch {
    return null;
  }
}
