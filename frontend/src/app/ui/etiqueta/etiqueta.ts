import { booleanAttribute, Component, input } from '@angular/core';

/**
 * Etiqueta de filtro con forma de píldora. Es un <button> que se activa y se
 * desactiva: comunica su estado con aria-pressed, no solo con el color.
 * El texto va dentro: <app-etiqueta [activa]="true">Láminas</app-etiqueta>
 */
@Component({
  imports: [],
  selector: 'app-etiqueta',
  styleUrl: './etiqueta.scss',
  templateUrl: './etiqueta.html',
})
export class Etiqueta {
  readonly activa = input(false, { transform: booleanAttribute });
}
