import { Component, input } from '@angular/core';
import { BotonIcono } from '../boton-icono/boton-icono';
import { NombreIcono } from '../icono/nombre-icono';

/**
 * Botón redondo fijo en la esquina inferior derecha («+» de «Añadir nuevo» en el panel).
 * Usa boton-icono por dentro y solo añade lo suyo: posición fija y sombra.
 * El clic del <button> interior llega al padre: <app-boton-flotante (click)="…" />
 *
 * Uso: <app-boton-flotante etiqueta="Añadir lámina" (click)="anadir()" />
 */
@Component({
  imports: [BotonIcono],
  selector: 'app-boton-flotante',
  styleUrl: './boton-flotante.scss',
  templateUrl: './boton-flotante.html',
})
export class BotonFlotante {
  /** Qué añade, de forma concreta: «Añadir taller presencial», no solo «Añadir». */
  readonly etiqueta = input.required<string>();

  readonly icono = input<NombreIcono>('anadir');
}
