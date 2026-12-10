import { Component, computed, DestroyRef, ElementRef, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { catchError, of, switchMap, tap } from 'rxjs';
import {
  ETIQUETA_TIPO,
  ImagenProducto,
  SesionTaller,
  TEMATICAS,
  TipoProducto,
} from '../../../core/models/producto';
import { ProductoAdmin, TIPOS } from '../../../core/models/producto-admin';
import { AdminProductosService } from '../../../core/services/admin-productos.service';
import { Boton } from '../../../ui/boton/boton';
import { BotonIcono } from '../../../ui/boton-icono/boton-icono';
import { enfocarPrimerError } from '../../acceso/iniciar-sesion-page/iniciar-sesion-page';
import { mensajeDeError } from '../../acceso/mensajes-error';

/**
 * Campos propios de cada tipo. El formulario tiene todos los campos,
 * pero solo se activan los del tipo del producto; los demás se desactivan,
 * así no se validan ni se envían a la API.
 */
const CAMPOS_POR_TIPO: Record<TipoProducto, string[]> = {
  'taller-en-linea': ['tematica', 'duracionHoras', 'nivel'],
  'taller-presencial': ['tematica', 'duracionHoras', 'lugar', 'materialIncluido', 'edadMinima', 'edadMaxima', 'queAprenderas', 'sesiones'],
  lamina: ['tamano', 'existencias'],
  servicio: ['area', 'incluye', 'plazo', 'formato'],
};

const CAMPOS_DE_DETALLE = [...new Set(Object.values(CAMPOS_POR_TIPO).flat())];


/** Tipos de imagen y peso máximo que acepta la API. */
const FORMATOS_IMAGEN = ['image/jpeg', 'image/png', 'image/webp'];
const PESO_MAXIMO_IMAGEN = 2 * 1024 * 1024;

/** Una fila de sesión del formulario (solo talleres presenciales). */
function grupoSesion(fb: FormBuilder, sesion?: SesionTaller) {
  return fb.nonNullable.group({
    id: fb.control<number | null>(sesion?.id ?? null),
    fecha: [sesion ? aFechaLocal(sesion.fecha) : '', Validators.required],
    plazasTotales: [sesion?.plazasTotales ?? 10, [Validators.required, Validators.min(1), Validators.max(500)]],
    // Solo se muestra; las plazas libres las calcula la API.
    plazasLibres: fb.control<number | null>({ value: sesion?.plazasLibres ?? null, disabled: true }),
  });
}

type GrupoSesion = ReturnType<typeof grupoSesion>;

/** "2026-12-12T10:00:00Z" → "2026-12-12T11:00", el formato de <input type="datetime-local">. */
function aFechaLocal(iso: string): string {
  const fecha = new Date(iso);
  const local = new Date(fecha.getTime() - fecha.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

/**
 * Editar un producto del catálogo.
 * La misma página sirve para crear y para editar:
 *   - Crear:  /admin/productos/:tipo/nuevo        (sin id; el tipo lo da la URL)
 *   - Editar: /admin/productos/:tipo/:id/editar
 */
@Component({
  imports: [ReactiveFormsModule, Boton, BotonIcono],
  selector: 'app-admin-editar-page',
  styleUrls: ['../admin.scss', './admin-editar-page.page.scss'],
  templateUrl: './admin-editar-page.page.html',
})
export class AdminEditarPagePage {
  private readonly servicio = inject(AdminProductosService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  /** Llegan de la URL gracias a withComponentInputBinding. */
  readonly tipo = input.required<string>();
  /** Solo al editar. Si no hay id, la página está creando un producto nuevo. */
  readonly id = input<string>();

  protected readonly creando = computed(() => !this.id());

  protected readonly producto = signal<ProductoAdmin | null>(null);
  protected readonly estado = signal<'cargando' | 'listo' | 'error'>('cargando');
  protected readonly guardando = signal(false);
  protected readonly error = signal<string | null>(null);
  /** Mensaje tras guardar; se anuncia en una región viva. */
  protected readonly mensaje = signal('');
  private enviado = false;

  protected readonly TEMATICAS = TEMATICAS;

  // ---------- Imágenes ----------
  /** Archivo elegido que todavía no se ha subido. */
  protected readonly archivoNuevo = signal<File | null>(null);
  /** Vista previa local del archivo elegido (URL temporal del navegador). */
  protected readonly vistaPrevia = signal<string | null>(null);
  protected readonly subiendoImagen = signal(false);
  protected readonly errorImagen = signal<string | null>(null);
  /** Texto alternativo de la imagen nueva. Va aparte del formulario: no bloquea «Guardar producto». */
  protected readonly textoAlternativo = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.maxLength(255)],
  });

  protected readonly imagenes = computed<ImagenProducto[]>(() => this.producto()?.imagenes ?? []);

  /** Tipo del producto: el del producto cargado o, al crear, el de la URL. */
  protected readonly tipoActual = computed(() => this.producto()?.tipo ?? (this.tipo() as TipoProducto));

  protected readonly etiquetaTipo = computed(() => ETIQUETA_TIPO[this.tipoActual()] ?? '');

  protected readonly formulario = this.fb.nonNullable.group({
    // Comunes
    titulo: ['', [Validators.required, Validators.maxLength(255)]],
    resumen: ['', [Validators.required, Validators.maxLength(255)]],
    descripcion: ['', [Validators.required, Validators.maxLength(5000)]],
    precio: [0, [Validators.required, Validators.min(0), Validators.max(99999.99)]],
    publicado: [true],

    // Talleres (en línea y presencial). Empieza vacía: hay que elegirla.
    tematica: ['', Validators.required],
    duracionHoras: [1, [Validators.required, Validators.min(0.5), Validators.max(200)]],
    // Taller en línea
    nivel: ['iniciacion', Validators.required],
    // Taller presencial
    lugar: ['', [Validators.required, Validators.maxLength(255)]],
    materialIncluido: [false],
    edadMinima: this.fb.control<number | null>(null, [Validators.min(0), Validators.max(99)]),
    edadMaxima: this.fb.control<number | null>(null, [Validators.min(0), Validators.max(99)]),
    queAprenderas: ['', Validators.maxLength(2000)],
    sesiones: this.fb.array<GrupoSesion>([]),
    // Lámina
    tamano: ['', [Validators.required, Validators.maxLength(20)]],
    existencias: [0, [Validators.required, Validators.min(0), Validators.max(100000)]],
    // Servicio
    area: ['marca', Validators.required],
    incluye: ['', [Validators.required, Validators.maxLength(2000)]],
    plazo: ['', [Validators.required, Validators.maxLength(100)]],
    formato: ['', [Validators.required, Validators.maxLength(100)]],
  });

  protected get sesiones() {
    return this.formulario.controls.sesiones;
  }

  constructor() {
    this.destroyRef.onDestroy(() => this.limpiarVistaPrevia());

    // Mensaje que deja la página al crear un producto y venir aquí a editarlo.
    const mensajeAlLlegar = this.router.getCurrentNavigation()?.extras.state?.['mensaje'];
    if (typeof mensajeAlLlegar === 'string') this.mensaje.set(mensajeAlLlegar);

    toObservable(this.id)
      .pipe(
        tap((id) => {
          if (!id) this.prepararNuevo();
          else this.estado.set('cargando');
        }),
        switchMap((id) => (id ? this.servicio.obtener(Number(id)).pipe(catchError(() => of(null))) : of(undefined))),
        takeUntilDestroyed(),
      )
      .subscribe((producto) => {
        if (producto === undefined) return; // creando: no hay nada que cargar
        if (!producto) {
          this.estado.set('error');
          return;
        }
        this.rellenar(producto);
        this.estado.set('listo');
      });
  }

  /** Formulario vacío para un producto nuevo del tipo de la URL. */
  private prepararNuevo(): void {
    const tipo = this.tipo() as TipoProducto;
    if (!TIPOS.includes(tipo)) {
      this.router.navigate(['/admin']);
      return;
    }

    this.producto.set(null);
    this.sesiones.clear();
    this.formulario.reset();
    this.activarCamposDe(tipo);
    // Un producto nuevo empieza oculto: así se puede completar (y añadirle imágenes) antes de publicarlo.
    this.formulario.patchValue({ publicado: false });
    this.estado.set('listo');
  }

  /** Activa solo los campos de este tipo; los demás no se validan ni se envían. */
  private activarCamposDe(tipo: TipoProducto): void {
    const propios = CAMPOS_POR_TIPO[tipo];
    for (const campo of CAMPOS_DE_DETALLE) {
      const control = this.formulario.get(campo)!;
      if (propios.includes(campo)) control.enable();
      else control.disable();
    }
  }

  /** Pone en el formulario los datos del producto que llegan de la API. */
  private rellenar(producto: ProductoAdmin): void {
    this.producto.set(producto);

    this.activarCamposDe(producto.tipo);

    // Las sesiones son una lista: se vacía y se crea una fila por sesión.
    this.sesiones.clear();
    if (producto.tipo === 'taller-presencial') {
      producto.sesiones.forEach((s) => this.sesiones.push(grupoSesion(this.fb, s)));
    }

    // patchValue copia los campos que coinciden por nombre e ignora el resto.
    // La temática puede llegar null (talleres antiguos): el desplegable la muestra sin elegir.
    const { sesiones, tematica, ...resto } = producto as ProductoAdmin & { sesiones?: unknown; tematica?: string | null };
    this.formulario.patchValue({ ...resto, tematica: tematica ?? '' });
    this.formulario.markAsPristine();
  }

  protected anadirSesion(): void {
    this.sesiones.push(grupoSesion(this.fb));
  }

  protected quitarSesion(indice: number): void {
    this.sesiones.removeAt(indice);
  }

  protected invalido(ruta: string): boolean {
    const control = this.formulario.get(ruta);
    return !!control && control.invalid && (control.touched || this.enviado);
  }

  protected guardar(): void {
    this.enviado = true;
    this.error.set(null);
    this.mensaje.set('');

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      enfocarPrimerError(this.elemento.nativeElement);
      return;
    }

    const producto = this.producto();
    const tipo = this.tipoActual();
    // .value no incluye los campos desactivados (los de otros tipos ni plazasLibres).
    const datos: Record<string, unknown> = { ...this.formulario.value };
    if (tipo === 'taller-presencial') {
      datos['sesiones'] = this.sesiones.controls.map((s) => ({
        id: s.controls.id.value,
        fecha: new Date(s.controls.fecha.value).toISOString(),
        plazasTotales: s.controls.plazasTotales.value,
      }));
    }

    this.guardando.set(true);

    // Crear: después se va a la página de editar el producto nuevo, donde ya se pueden subir imágenes.
    if (!producto) {
      this.servicio.crear({ ...datos, tipo }).subscribe({
        next: (creado) =>
          this.router.navigate(['/admin/productos', creado.tipo, creado.id, 'editar'], {
            replaceUrl: true, // «Atrás» no vuelve al formulario vacío
            state: { mensaje: `Se ha creado «${creado.titulo}». Ahora puedes añadirle imágenes.` },
          }),
        error: (error) => {
          this.guardando.set(false);
          this.error.set(mensajeDeError(error));
        },
      });
      return;
    }

    this.servicio.actualizar(producto.id, datos).subscribe({
      next: (actualizado) => {
        this.guardando.set(false);
        this.enviado = false;
        this.rellenar(actualizado);
        this.mensaje.set(`Se han guardado los cambios de «${actualizado.titulo}».`);
      },
      error: (error) => {
        this.guardando.set(false);
        this.error.set(mensajeDeError(error));
      },
    });
  }

  // ---------- Imágenes ----------

  protected elegirImagen(evento: Event): void {
    const campo = evento.target as HTMLInputElement;
    const archivo = campo.files?.[0];
    campo.value = ''; // permite volver a elegir el mismo archivo
    if (!archivo) return;

    this.errorImagen.set(null);
    if (!FORMATOS_IMAGEN.includes(archivo.type)) {
      this.errorImagen.set('La imagen tiene que ser JPG, PNG o WebP.');
      return;
    }
    if (archivo.size > PESO_MAXIMO_IMAGEN) {
      this.errorImagen.set('La imagen no puede pesar más de 2 MB.');
      return;
    }

    this.limpiarVistaPrevia();
    this.archivoNuevo.set(archivo);
    this.vistaPrevia.set(URL.createObjectURL(archivo));
    this.textoAlternativo.reset();
    // Lleva el foco al texto alternativo, que es lo siguiente que hay que rellenar.
    setTimeout(() => this.elemento.nativeElement.querySelector<HTMLElement>('#texto-alternativo')?.focus());
  }

  protected cancelarImagen(): void {
    this.limpiarVistaPrevia();
    this.archivoNuevo.set(null);
    this.errorImagen.set(null);
  }

  protected subirImagen(): void {
    const archivo = this.archivoNuevo();
    const producto = this.producto();
    if (!archivo || !producto) return;

    if (this.textoAlternativo.invalid) {
      this.textoAlternativo.markAsTouched();
      this.elemento.nativeElement.querySelector<HTMLElement>('#texto-alternativo')?.focus();
      return;
    }

    this.subiendoImagen.set(true);
    this.errorImagen.set(null);
    this.servicio.subirImagen(producto.id, archivo, this.textoAlternativo.value.trim()).subscribe({
      next: (actualizado) => {
        this.subiendoImagen.set(false);
        this.cancelarImagen();
        this.actualizarImagenes(actualizado);
        this.mensaje.set('Imagen añadida.');
      },
      error: (error) => {
        this.subiendoImagen.set(false);
        this.errorImagen.set(mensajeDeError(error));
      },
    });
  }

  protected hacerPrincipal(imagen: ImagenProducto): void {
    const producto = this.producto()!;
    this.servicio.hacerPrincipal(producto.id, imagen.id).subscribe({
      next: (actualizado) => {
        this.actualizarImagenes(actualizado);
        this.mensaje.set('Imagen principal cambiada. Es la que se verá en la tarjeta del catálogo.');
      },
      error: (error) => this.errorImagen.set(mensajeDeError(error)),
    });
  }

  protected eliminarImagen(imagen: ImagenProducto): void {
    if (!confirm('¿Eliminar esta imagen? Esta acción no se puede deshacer.')) return;
    const producto = this.producto()!;
    this.servicio.eliminarImagen(producto.id, imagen.id).subscribe({
      next: (actualizado) => {
        this.actualizarImagenes(actualizado);
        this.mensaje.set('Imagen eliminada.');
      },
      error: (error) => this.errorImagen.set(mensajeDeError(error)),
    });
  }

  /**
   * Solo cambia la lista de imágenes: así no se pierde lo que se haya
   * escrito en el formulario y todavía no se haya guardado.
   */
  private actualizarImagenes(actualizado: ProductoAdmin): void {
    this.producto.update((p) => (p ? { ...p, imagenes: actualizado.imagenes } : p));
  }

  private limpiarVistaPrevia(): void {
    const url = this.vistaPrevia();
    if (url) URL.revokeObjectURL(url);
    this.vistaPrevia.set(null);
  }

  protected volver(): void {
    this.router.navigate(['/admin/productos', this.producto()?.tipo ?? this.tipo()]);
  }
}