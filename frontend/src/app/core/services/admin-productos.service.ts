import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { TipoProducto } from '../models/producto';
import { ProductoAdmin } from '../models/producto-admin';

interface RespuestaApi<T> {
  data: T;
}

/** Gestión del catálogo desde el panel. Todas las rutas exigen el rol de administradora en la API. */
@Injectable({ providedIn: 'root' })
export class AdminProductosService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/admin/productos`;

  listar(tipo?: TipoProducto): Observable<ProductoAdmin[]> {
    const params = tipo ? new HttpParams().set('tipo', tipo) : undefined;
    return this.http.get<RespuestaApi<ProductoAdmin[]>>(this.url, { params }).pipe(map((r) => r.data));
  }

  obtener(id: number): Observable<ProductoAdmin> {
    return this.http.get<RespuestaApi<ProductoAdmin>>(`${this.url}/${id}`).pipe(map((r) => r.data));
  }

  crear(datos: object): Observable<ProductoAdmin> {
    return this.http.post<RespuestaApi<ProductoAdmin>>(this.url, datos).pipe(map((r) => r.data));
  }

  actualizar(id: number, datos: object): Observable<ProductoAdmin> {
    return this.http.put<RespuestaApi<ProductoAdmin>>(`${this.url}/${id}`, datos).pipe(map((r) => r.data));
  }

  cambiarPublicado(id: number, publicado: boolean): Observable<ProductoAdmin> {
    return this.http
      .patch<RespuestaApi<ProductoAdmin>>(`${this.url}/${id}/publicado`, { publicado })
      .pipe(map((r) => r.data));
  }

  /** Sube una imagen (multipart). Devuelve el producto con la lista de imágenes actualizada. */
  subirImagen(id: number, archivo: File, textoAlternativo: string): Observable<ProductoAdmin> {
    const datos = new FormData();
    datos.append('imagen', archivo);
    datos.append('textoAlternativo', textoAlternativo);
    return this.http.post<RespuestaApi<ProductoAdmin>>(`${this.url}/${id}/imagenes`, datos).pipe(map((r) => r.data));
  }

  /** Convierte una imagen en la principal: la que se ve en la tarjeta del catálogo. */
  hacerPrincipal(id: number, imagenId: number): Observable<ProductoAdmin> {
    return this.http
      .patch<RespuestaApi<ProductoAdmin>>(`${this.url}/${id}/imagenes/${imagenId}/principal`, {})
      .pipe(map((r) => r.data));
  }

  eliminarImagen(id: number, imagenId: number): Observable<ProductoAdmin> {
    return this.http
      .delete<RespuestaApi<ProductoAdmin>>(`${this.url}/${id}/imagenes/${imagenId}`)
      .pipe(map((r) => r.data));
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
