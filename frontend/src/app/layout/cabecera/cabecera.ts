import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BotonIcono } from '../../ui/boton-icono/boton-icono';
import { MenuLateral } from '../menu-lateral/menu-lateral';

/** Cabecera común a todas las páginas: logo y botón que abre el menú principal. */
@Component({
  imports: [RouterLink, BotonIcono, MenuLateral],
  selector: 'app-cabecera',
  styleUrl: './cabecera.scss',
  templateUrl: './cabecera.html',
  host: {
    // Escape cierra el menú, como se espera de un panel desplegable.
    '(document:keydown.escape)': 'abierto.set(false)',
  },
})
export class Cabecera {
  protected readonly abierto = signal(false);
}
