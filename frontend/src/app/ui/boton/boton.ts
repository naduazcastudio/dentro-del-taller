import { booleanAttribute, Directive, input } from '@angular/core';

/** primaria: fondo amarillo (acción principal). secundaria: solo borde lila. */
export type VarianteBoton = 'primaria' | 'secundaria';

/**
 * Da el estilo de botón de la guía a un <button> o a un <a> con texto.
 * No crea ningún elemento: el <button> sigue siendo un <button> y el <a> un enlace,
 * así se conservan el teclado, el foco y lo que anuncian los lectores de pantalla.
 * Los estilos están en src/styles/_botones.scss.
 *
 * Uso:
 *   <button type="button" appBoton>Añadir al carrito</button>
 *   <a appBoton variante="secundaria" routerLink="/catalogo">Ver catálogo</a>
 *   <button type="submit" appBoton completo>Entrar</button>
 */
@Directive({
  selector: 'button[appBoton], a[appBoton]',
  host: {
    class: 'boton',
    '[class.boton--secundaria]': "variante() === 'secundaria'",
    '[class.boton--completo]': 'completo()',
  },
})
export class Boton {
  readonly variante = input<VarianteBoton>('primaria');

  /** Ocupa todo el ancho disponible (p. ej. «Añadir al carrito» en la ficha). */
  readonly completo = input(false, { transform: booleanAttribute });
}
