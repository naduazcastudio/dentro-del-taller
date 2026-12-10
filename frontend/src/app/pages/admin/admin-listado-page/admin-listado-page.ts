import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { catchError, of, switchMap, tap } from 'rxjs';
import { TipoProducto } from '../../../core/models/producto';
import { PLAZAS_BAJAS, ProductoAdmin, STOCK_BAJO, TIPO_PLURAL, TIPOS } from '../../../core/models/producto-admin';
import { AdminProductosService } from '../../../core/services/admin-productos.service';
import { Boton } from '../../../ui/boton/boton';
import { BotonFlotante } from '../../../ui/boton-flotante/boton-flotante';
import { BotonIcono } from '../../../ui/boton-icono/boton-icono';

const ETIQUETA_ANADIR: Record<TipoProducto, string> = {
  'taller-en-linea': 'Añadir taller en línea',
  'taller-presencial': 'Añadir taller presencial',
  lamina: 'Añadir lámina',
  servicio: 'Añadir servicio',
};

/**
 * Un único listado configurable para los cuatro tipos (frames 21–23).
 * Ruta: /admin/productos/:tipo
 */
@Component({
  imports: [CurrencyPipe, DatePipe, RouterLink, Boton, BotonIcono, BotonFlotante],
  selector: 'app-admin-listado-page',
  styleUrl: '../admin.scss',
  templateUrl: './admin-listado-page.html',
})
export class AdminListadoPage {
  private readonly servicio = inject(AdminProductosService);
  private readonly router = inject(Router);

  readonly tipo = input.required<string>();

  protected readonly productos = signal<ProductoAdmin[]>([]);
  protected readonly estado = signal<'cargando' | 'listo' | 'error'>('cargando');
  /** Mensaje tras una acción; se anuncia en una región viva. */
  protected readonly mensaje = signal('');

  protected readonly titulo = computed(() => TIPO_PLURAL[this.tipo() as TipoProducto] ?? '');
  protected readonly STOCK_BAJO = STOCK_BAJO;

  /** Nombre accesible del botón «+»: dice qué añade («Añadir lámina»). */
  protected readonly etiquetaAnadir = computed(() => ETIQUETA_ANADIR[this.tipo() as TipoProducto] ?? 'Añadir producto');

  constructor() {
    toObservable(this.tipo)
      .pipe(
        tap((tipo) => {
          if (!TIPOS.includes(tipo as TipoProducto)) this.router.navigate(['/admin']);
          this.estado.set('cargando');
        }),
        switchMap((tipo) => this.servicio.listar(tipo as TipoProducto).pipe(catchError(() => of(null)))),
        takeUntilDestroyed(),
      )
      .subscribe((productos) => {
        this.productos.set(productos ?? []);
        this.estado.set(productos ? 'listo' : 'error');
      });
  }

  protected anadir(): void {
    this.router.navigate(['/admin/productos', this.tipo(), 'nuevo']);
  }

  protected volver(): void {
    this.router.navigate(['/admin']);
  }

  /** Próxima sesión de un taller presencial y si le quedan pocas plazas. */
  protected proximaSesion(producto: ProductoAdmin) {
    if (producto.tipo !== 'taller-presencial') return null;
    const ahora = new Date();
    const futura = producto.sesiones.find((s) => new Date(s.fecha) > ahora);
    return futura ? { ...futura, pocas: futura.plazasLibres <= PLAZAS_BAJAS } : null;
  }

  protected cambiarPublicado(producto: ProductoAdmin): void {
    this.servicio.cambiarPublicado(producto.id, !producto.publicado).subscribe({
      next: (actualizado) => {
        this.productos.update((lista) => lista.map((p) => (p.id === actualizado.id ? actualizado : p)));
        this.mensaje.set(
          actualizado.publicado
            ? `«${actualizado.titulo}» ya se muestra en el catálogo.`
            : `«${actualizado.titulo}» se ha ocultado del catálogo.`,
        );
      },
      error: () => this.mensaje.set('No se ha podido cambiar la visibilidad. Inténtalo de nuevo.'),
    });
  }

  protected eliminar(producto: ProductoAdmin): void {
    // Confirmación: eliminar no se puede deshacer.
    if (!confirm(`¿Seguro que quieres eliminar «${producto.titulo}»? Esta acción no se puede deshacer.`)) return;

    this.servicio.eliminar(producto.id).subscribe({
      next: () => {
        this.productos.update((lista) => lista.filter((p) => p.id !== producto.id));
        this.mensaje.set(`«${producto.titulo}» se ha eliminado.`);
      },
      error: () => this.mensaje.set('No se ha podido eliminar el producto. Inténtalo de nuevo.'),
    });
  }
}
