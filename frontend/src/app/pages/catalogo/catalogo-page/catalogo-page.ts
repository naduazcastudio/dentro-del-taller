import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { categoriaDe, Producto, rotuloDe, TEMATICAS, tematicaDe } from '../../../core/models/producto';
import { CatalogoService } from '../../../core/services/catalogo.service';
import { BarraBusqueda } from '../../../ui/barra-busqueda/barra-busqueda';
import { Boton } from '../../../ui/boton/boton';
import { GrupoEtiquetas, OpcionEtiqueta } from '../../../ui/grupo-etiquetas/grupo-etiquetas';
import { TarjetaCatalogo } from '../tarjeta-catalogo/tarjeta-catalogo';

type Estado = 'cargando' | 'listo' | 'error';

/** Para buscar sin distinguir mayúsculas ni acentos: «animacion» encuentra «Animación». */
function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

/** Texto en el que se busca: título, resumen, descripción, tipo y temática. */
function textoBuscable(producto: Producto): string {
  return normalizar([producto.titulo, producto.resumen, producto.descripcion, rotuloDe(producto)].join(' '));
}

/**
 * Página del catálogo. Es la única pieza de su zona con estado:
 * pide los productos al servicio, guarda el filtro activo y calcula la lista visible.
 */
@Component({
  imports: [BarraBusqueda, GrupoEtiquetas, TarjetaCatalogo, Boton],
  selector: 'app-catalogo-page',
  styleUrl: './catalogo-page.scss',
  templateUrl: './catalogo-page.html',
})
export class CatalogoPage {
  private readonly catalogo = inject(CatalogoService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly productos = signal<Producto[]>([]);
  protected readonly estado = signal<Estado>('cargando');

  /** «todo» no es una categoría: es la opción que no filtra. */
  protected readonly filtro = signal('todo');

  /** Segundo filtro, solo para talleres. «todas» es la opción que no filtra. */
  protected readonly tematica = signal('todas');

  /** Texto del buscador. */
  protected readonly busqueda = signal('');

  /** Panel de filtros (temática), que abre y cierra el botón del buscador. */
  protected readonly filtrosAbiertos = signal(false);

  protected readonly opciones: OpcionEtiqueta[] = [
    { valor: 'todo', texto: 'Todo' },
    { valor: 'en-linea', texto: 'Talleres en línea' },
    { valor: 'presenciales', texto: 'Presenciales' },
    { valor: 'laminas', texto: 'Láminas' },
    { valor: 'marca', texto: 'Diseño de marca' },
    { valor: 'web', texto: 'Desarrollo web' },
  ];

  /** Productos de la categoría elegida (primer filtro). */
  private readonly deCategoria = computed(() => {
    const filtro = this.filtro();
    const productos = this.productos();
    return filtro === 'todo' ? productos : productos.filter((p) => categoriaDe(p) === filtro);
  });

  /** Las temáticas son de talleres: solo filtran si la categoría puede incluir talleres. */
  private readonly categoriaConTalleres = computed(() => ['todo', 'en-linea', 'presenciales'].includes(this.filtro()));

  /** Todas las temáticas, siempre visibles en el panel de filtros. */
  protected readonly opcionesTematica: OpcionEtiqueta[] = [
    { valor: 'todas', texto: 'Todas' },
    ...TEMATICAS.map((t) => ({ valor: t.valor, texto: t.nombre })),
  ];

  /** Lista visible: se recalcula sola cuando cambian los productos, los filtros o la búsqueda. */
  protected readonly visibles = computed(() => {
    const tematica = this.tematica();
    let lista = this.deCategoria();
    if (tematica !== 'todas') {
      lista = lista.filter((p) => tematicaDe(p) === tematica);
    }
    // Cada palabra tiene que aparecer en algún sitio: «stop familia» encuentra «Stop motion en familia».
    const palabras = normalizar(this.busqueda()).split(/\s+/).filter(Boolean);
    return palabras.length ? lista.filter((p) => palabras.every((palabra) => textoBuscable(p).includes(palabra))) : lista;
  });

  /**
   * Elegir una temática estando en Láminas o en un servicio no daría resultados
   * (las temáticas son de talleres): en ese caso se vuelve a «Todo».
   */
  protected cambiarTematica(valor: string): void {
    this.tematica.set(valor);
    if (valor !== 'todas' && !this.categoriaConTalleres()) this.filtro.set('todo');
  }

  protected borrarBusqueda(): void {
    this.busqueda.set('');
    this.tematica.set('todas');
  }

  /** Al cambiar a una categoría sin talleres (láminas, servicios), la temática vuelve a «Todas». */
  protected cambiarFiltro(valor: string): void {
    this.filtro.set(valor);
    if (!this.categoriaConTalleres()) this.tematica.set('todas');
  }

  constructor() {
    this.cargar();
  }

  protected cargar(): void {
    this.estado.set('cargando');
    this.catalogo
      .listar()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (productos) => {
          this.productos.set(productos);
          this.estado.set('listo');
        },
        error: () => this.estado.set('error'),
      });
  }
}
