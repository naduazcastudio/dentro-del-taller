import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { Producto, rotuloDe, SesionTaller } from '../../../core/models/producto';
import { CatalogoService } from '../../../core/services/catalogo.service';
import { Boton } from '../../../ui/boton/boton';
import { BotonIcono } from '../../../ui/boton-icono/boton-icono';
import { CabeceraFicha } from '../cabecera-ficha/cabecera-ficha';
import { DatosClave } from '../datos-clave/datos-clave';
import { GaleriaImagenes } from '../galeria-imagenes/galeria-imagenes';
import { InformacionPractica } from '../informacion-practica/informacion-practica';
import { accionPrincipal, datosClave } from './datos-ficha';

type Estado = 'cargando' | 'listo' | 'no-encontrado' | 'error';

/**
 * Ficha de producto: una sola página para los cuatro tipos.
 * Carga el producto a partir del slug de la URL y muestra las secciones de su tipo.
 */
@Component({
  imports: [
    DatePipe,
    RouterLink,
    Boton,
    BotonIcono,
    CabeceraFicha,
    DatosClave,
    GaleriaImagenes,
    InformacionPractica,
  ],
  selector: 'app-ficha-page',
  styleUrl: './ficha-page.scss',
  templateUrl: './ficha-page.html',
})
export class FichaPage {
  private readonly catalogo = inject(CatalogoService);
  private readonly router = inject(Router);
  private readonly titulo = inject(Title);

  /** Llega directamente desde la ruta /ficha/:slug. */
  readonly slug = input.required<string>();

  protected readonly estado = signal<Estado>('cargando');
  protected readonly producto = signal<Producto | null>(null);
  private readonly intento = signal(0);

  // Datos derivados del producto: se recalculan solos cuando cambia.
  protected readonly tipo = computed(() => {
    const p = this.producto();
    return p ? rotuloDe(p) : '';
  });
  protected readonly datos = computed(() => {
    const p = this.producto();
    return p ? datosClave(p) : [];
  });
  protected readonly accion = computed(() => {
    const p = this.producto();
    return p ? accionPrincipal(p) : null;
  });
  protected readonly presencial = computed(() => {
    const p = this.producto();
    return p?.tipo === 'taller-presencial' ? p : null;
  });
  protected readonly servicio = computed(() => {
    const p = this.producto();
    return p?.tipo === 'servicio' ? p : null;
  });

  constructor() {
    // Cada vez que cambia el slug (o se pulsa «Reintentar») se pide el producto.
    // switchMap cancela la petición anterior si llega una nueva antes de terminar.
    toObservable(computed(() => ({ slug: this.slug(), intento: this.intento() })))
      .pipe(
        tap(() => this.estado.set('cargando')),
        switchMap(({ slug }) =>
          this.catalogo.obtener(slug).pipe(
            map((producto) => ({ producto, estado: 'listo' as Estado })),
            catchError((error: HttpErrorResponse) =>
              of({
                producto: null,
                estado: (error.status === 404 ? 'no-encontrado' : 'error') as Estado,
              }),
            ),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe(({ producto, estado }) => {
        this.producto.set(producto);
        this.estado.set(estado);
        // El título de la pestaña indica en qué página se está (WCAG 2.4.2).
        this.titulo.setTitle(
          producto ? `${producto.titulo} · Dentro del taller` : 'Producto no encontrado · Dentro del taller',
        );
      });
  }

  protected reintentar(): void {
    this.intento.update((n) => n + 1);
  }

  protected volver(): void {
    this.router.navigate(['/catalogo']);
  }

  protected textoPlazas(sesion: SesionTaller): string {
    if (sesion.plazasLibres === 0) return 'Completa';
    if (sesion.plazasLibres === 1) return 'Queda 1 plaza';
    if (sesion.plazasLibres <= 5) return `Quedan ${sesion.plazasLibres} plazas`;
    return `${sesion.plazasLibres} plazas libres`;
  }
}
