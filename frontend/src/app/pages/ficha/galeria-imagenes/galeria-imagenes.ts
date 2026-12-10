import { Component, computed, input } from '@angular/core';
import { ImagenProducto } from '../../../core/models/producto';

/** Imagen principal de la ficha. Si el producto aún no tiene imágenes, muestra un espacio decorativo. */
@Component({
  imports: [],
  selector: 'app-galeria-imagenes',
  styleUrl: './galeria-imagenes.scss',
  templateUrl: './galeria-imagenes.html',
})
export class GaleriaImagenes {
  readonly imagenes = input.required<ImagenProducto[]>();

  protected readonly principal = computed(() => this.imagenes()[0]);
}
