import { Component, computed, input } from '@angular/core';
import { NombreIcono } from './nombre-icono';

/**
 * Dibuja un icono del sprite public/iconos.svg.
 * Es decorativo: hereda el color (currentColor) y el tamaño (font-size)
 * del elemento que lo contiene. El texto accesible lo pone quien lo usa.
 *
 * Uso: <app-icono nombre="cesta" />
 */
@Component({
  imports: [],
  selector: 'app-icono',
  styleUrl: './icono.scss',
  templateUrl: './icono.html',
})
export class Icono {
  /** Nombre del icono: el id de su <symbol> en el sprite. */
  readonly nombre = input.required<NombreIcono>();

  /** Ruta absoluta (empieza por /) para que funcione en cualquier página. */
  protected readonly ruta = computed(() => `/iconos.svg#${this.nombre()}`);
}
