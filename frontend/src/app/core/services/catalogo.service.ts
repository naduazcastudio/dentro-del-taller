import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Producto, TipoProducto } from '../models/producto';

/** Las respuestas de Laravel (API Resources) envuelven los datos en «data». */
interface RespuestaApi<T> {
  data: T;
}

/** Comunicación con el catálogo de la API. Los componentes nunca llaman a la API directamente. */
@Injectable({ providedIn: 'root' })
export class CatalogoService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/productos`;

  /** GET /api/productos (opcionalmente filtrado por tipo). */
  listar(tipo?: TipoProducto): Observable<Producto[]> {
    const params = tipo ? new HttpParams().set('tipo', tipo) : undefined;
    return this.http
      .get<RespuestaApi<Producto[]>>(this.url, { params })
      .pipe(map((respuesta) => respuesta.data));
  }

  /** GET /api/productos/{slug}: la ficha de un producto. */
  obtener(slug: string): Observable<Producto> {
    return this.http
      .get<RespuestaApi<Producto>>(`${this.url}/${encodeURIComponent(slug)}`)
      .pipe(map((respuesta) => respuesta.data));
  }
}
