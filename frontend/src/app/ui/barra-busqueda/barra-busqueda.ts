import { booleanAttribute, Component, input, model } from '@angular/core';
import { BotonIcono } from '../boton-icono/boton-icono';
import { Icono } from '../icono/icono';

/**
 * Buscador con lupa y, a su lado, el botón redondo de filtros.
 * El texto y si los filtros están abiertos se enlazan en las dos direcciones:
 *   <app-barra-busqueda etiqueta="Buscar en el catálogo" [(texto)]="busqueda"
 *                       [(filtrosAbiertos)]="abiertos" panelFiltros="filtros-catalogo" />
 * No filtra nada por sí mismo: solo avisa del texto; quien lo usa decide qué hacer con él.
 */
@Component({
  imports: [BotonIcono, Icono],
  selector: 'app-barra-busqueda',
  styleUrl: './barra-busqueda.scss',
  templateUrl: './barra-busqueda.html',
})
export class BarraBusqueda {
  /** Nombre accesible del campo (no se ve: el placeholder no sirve como etiqueta). */
  readonly etiqueta = input.required<string>();

  readonly placeholder = input('Buscar');

  /** Texto escrito en el buscador. */
  readonly texto = model('');

  /** Muestra el botón de filtros a la derecha. */
  readonly conFiltros = input(true, { transform: booleanAttribute });

  /** Si el panel de filtros está abierto (aria-expanded del botón). */
  readonly filtrosAbiertos = model(false);

  /** id del panel de filtros que abre y cierra el botón (aria-controls). */
  readonly panelFiltros = input<string>();

  protected escribir(evento: Event): void {
    this.texto.set((evento.target as HTMLInputElement).value);
  }

  protected alternarFiltros(): void {
    this.filtrosAbiertos.update((abiertos) => !abiertos);
  }
}
