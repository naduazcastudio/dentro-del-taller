import { Component, input } from '@angular/core';
import { DatoClave } from '../ficha-page/datos-ficha';

/** Dos cajas con un dato clave cada una (p. ej. Duración / Nivel). */
@Component({
  imports: [],
  selector: 'app-datos-clave',
  styleUrl: './datos-clave.scss',
  templateUrl: './datos-clave.html',
})
export class DatosClave {
  readonly datos = input.required<DatoClave[]>();
}
