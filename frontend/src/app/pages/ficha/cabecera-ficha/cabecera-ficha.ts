import { CurrencyPipe } from '@angular/common';
import { booleanAttribute, Component, input } from '@angular/core';

/** Tipo, título (h1) y precio del producto. En los servicios el precio va precedido de «Desde». */
@Component({
  imports: [CurrencyPipe],
  selector: 'app-cabecera-ficha',
  styleUrl: './cabecera-ficha.scss',
  templateUrl: './cabecera-ficha.html',
})
export class CabeceraFicha {
  readonly tipo = input.required<string>();
  readonly titulo = input.required<string>();
  readonly precio = input.required<number>();
  readonly desde = input(false, { transform: booleanAttribute });
}
