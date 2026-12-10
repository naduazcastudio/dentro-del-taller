import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Producto, rotuloDe } from '../../../core/models/producto';

/**
 * Tarjeta de un producto en el catálogo: imagen, tipo, título y resumen.
 * Toda la tarjeta es clicable, pero el enlace real es el título. El lector
 * de pantalla anuncia un solo enlace por tarjeta, con un nombre claro.
 */
@Component({
  imports: [RouterLink],
  selector: 'app-tarjeta-catalogo',
  styleUrl: './tarjeta-catalogo.scss',
  templateUrl: './tarjeta-catalogo.html',
})
export class TarjetaCatalogo {
  readonly producto = input.required<Producto>();

  /** «Taller presencial · Stop motion», o solo el tipo si no es un taller. */
  protected readonly tipo = computed(() => rotuloDe(this.producto()));
  protected readonly imagen = computed(() => this.producto().imagenes[0]);
}
