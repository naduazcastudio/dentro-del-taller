import { Component, input, model } from '@angular/core';
import { Etiqueta } from '../etiqueta/etiqueta';

export interface OpcionEtiqueta {
  /** Valor interno (p. ej. 'laminas'). */
  valor: string;
  /** Texto visible (p. ej. 'Láminas'). */
  texto: string;
}

/**
 * Fila de etiquetas de las que solo una puede estar activa (filtro del catálogo).
 * La opción seleccionada se enlaza en las dos direcciones:
 *   <app-grupo-etiquetas nombre="Filtrar por tipo" [opciones]="…" [(seleccionada)]="filtro" />
 */
@Component({
  imports: [Etiqueta],
  selector: 'app-grupo-etiquetas',
  styleUrl: './grupo-etiquetas.scss',
  templateUrl: './grupo-etiquetas.html',
})
export class GrupoEtiquetas {
  readonly opciones = input.required<OpcionEtiqueta[]>();

  /** Nombre accesible del grupo: lo anuncian los lectores de pantalla. */
  readonly nombre = input.required<string>();

  readonly seleccionada = model.required<string>();
}
