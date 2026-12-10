import { Component, input } from '@angular/core';
import { Icono } from '../icono/icono';
import { NombreIcono } from '../icono/nombre-icono';

/** relleno: círculo de color con el icono encima. contorno: solo el borde y el icono. */
export type VarianteBotonIcono = 'relleno' | 'contorno';

/** Color del botón: acento (amarillo), exito (verde) o error (rosa). */
export type TonoBotonIcono = 'acento' | 'exito' | 'error';

/**
 * Botón redondo que solo contiene un icono.
 * Como no tiene texto visible, la etiqueta es obligatoria: se lee como aria-label.
 * El clic del <button> interior llega al padre: app-boton-icono  />
 */

@Component({
  imports: [Icono],
  selector: 'app-boton-icono',
  styleUrl: './boton-icono.scss',
  templateUrl: './boton-icono.html',
})
export class BotonIcono {
  /** Icono del sprite que se muestra dentro. */
  readonly icono = input.required<NombreIcono>();

  /** Qué hace el botón y sobre qué. */
  readonly etiqueta = input.required<string>();

  readonly variante = input<VarianteBotonIcono>('relleno');

  readonly tono = input<TonoBotonIcono>('acento');

  /**
   * Solo para botones que se activan y se desactivan (Guardar).
   * el botón (si no se indica) no lleva aria-pressed.
   */
  readonly pulsado = input<boolean | undefined>(undefined);

  /**
   * Solo para botones que abren y cierran otra parte de la página (el menú).
   * el botón no lleva aria-expanded.
   */
  readonly expandido = input<boolean | undefined>(undefined);

  /** id del elemento que abre y cierra el botón (aria-controls). */
  readonly controla = input<string | undefined>(undefined);
}
