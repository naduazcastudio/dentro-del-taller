/**
 * Modelo de producto del catálogo de «Dentro del taller».
 *
 * Decisión de diseño: una interfaz base con lo común y una interfaz por tipo
 * (unión discriminada por el campo `tipo`). Así TypeScript sabe qué datos tiene
 * cada producto: dentro de un `@switch (producto.tipo)` solo deja usar los campos
 * de ese tipo, y avisa si falta alguno.
 *
 * Las fechas llegan de la API como texto ISO 8601 ("2026-12-12T10:00:00Z").
 * Los precios se expresan en euros.
 */

/** Los cuatro tipos de producto. Es lo que se lee en el rótulo de la tarjeta. */
export type TipoProducto = 'taller-en-linea' | 'taller-presencial' | 'lamina' | 'servicio';

/** Solo para servicios: diseño de marca o desarrollo web. */
export type AreaServicio = 'marca' | 'web';

export type NivelTaller = 'iniciacion' | 'intermedio' | 'avanzado';

/**
 * Temática de un taller (en línea o presencial). Sirve para filtrar el catálogo.
 * La lista válida también está en la API (Producto::TEMATICAS): si se añade una, hay que añadirla en los dos sitios.
 */
export type Tematica =
  | 'animacion-2d'
  | 'stop-motion'
  | 'diseno'
  | 'ar-videojuegos'
  | 'juegos-de-mesa'
  | 'electronica-creativa'
  | 'programacion'
  | 'design-fiction'
  | 'ia-etica';

/** Nombre visible de cada temática, en el orden en que aparecen en desplegables y filtros. */
export const TEMATICAS: { valor: Tematica; nombre: string }[] = [
  { valor: 'animacion-2d', nombre: 'Animación 2D' },
  { valor: 'stop-motion', nombre: 'Stop motion' },
  { valor: 'diseno', nombre: 'Diseño' },
  { valor: 'ar-videojuegos', nombre: 'AR y videojuegos' },
  { valor: 'juegos-de-mesa', nombre: 'Juegos de mesa' },
  { valor: 'electronica-creativa', nombre: 'Electrónica creativa' },
  { valor: 'programacion', nombre: 'Programación creativa' },
  { valor: 'design-fiction', nombre: 'Design Fiction' },
  { valor: 'ia-etica', nombre: 'IA y ética' },
];

export const ETIQUETA_TEMATICA = Object.fromEntries(TEMATICAS.map((t) => [t.valor, t.nombre])) as Record<
  Tematica,
  string
>;

/** Imagen con su texto alternativo, obligatorio para los lectores de pantalla. */
export interface ImagenProducto {
  id: number;
  /** Dirección completa de la imagen. */
  ruta: string;
  textoAlternativo: string;
}

/** Lo que tienen todos los productos. */
interface ProductoBase {
  id: number;
  /** Parte de la URL de la ficha: /ficha/stop-motion-en-familia */
  slug: string;
  titulo: string;
  /** Resumen corto para la tarjeta del catálogo. */
  resumen: string;
  /** Texto completo de la ficha. */
  descripcion: string;
  /** Imágenes del producto; la primera es la principal. */
  imagenes: ImagenProducto[];
  /** Precio en euros. En los servicios es el precio «desde». */
  precio: number;
}

export interface TallerEnLinea extends ProductoBase {
  tipo: 'taller-en-linea';
  /** Puede faltar en talleres creados antes de que existiera la temática. */
  tematica?: Tematica | null;
  duracionHoras: number;
  nivel: NivelTaller;
}

/** Una fecha concreta de un taller presencial, con sus propias plazas. */
export interface SesionTaller {
  id: number;
  fecha: string;
  plazasTotales: number;
  plazasLibres: number;
}

export interface TallerPresencial extends ProductoBase {
  tipo: 'taller-presencial';
  /** Puede faltar en talleres creados antes de que existiera la temática. */
  tematica?: Tematica | null;
  /** Un mismo taller puede repetirse en varias fechas. */
  sesiones: SesionTaller[];
  duracionHoras: number;
  lugar: string;
  materialIncluido: boolean;
  edadMinima?: number;
  edadMaxima?: number;
  queAprenderas?: string;
}

export interface Lamina extends ProductoBase {
  tipo: 'lamina';
  /** Formato de impresión, p. ej. "A4". */
  tamano: string;
  existencias: number;
}

export interface Servicio extends ProductoBase {
  tipo: 'servicio';
  area: AreaServicio;
  /** Qué incluye el servicio. */
  incluye: string;
  /** Plazo orientativo, p. ej. "3 semanas". */
  plazo: string;
  /** Formato del encargo, p. ej. "A medida". */
  formato: string;
}

export type Producto = TallerEnLinea | TallerPresencial | Lamina | Servicio;

/** Texto del rótulo de cada tipo, tal como aparece en el diseño. */
export const ETIQUETA_TIPO: Record<TipoProducto, string> = {
  'taller-en-linea': 'Taller en línea',
  'taller-presencial': 'Taller presencial',
  lamina: 'Obra gráfica',
  servicio: 'Servicio',
};

/**
 * Categorías del filtro del catálogo. No se guardan en la base de datos:
 * se calculan a partir del tipo y, en los servicios, del área.
 * «Todo» no es una categoría (ningún producto es «de todo»): es la opción
 * del filtro que no filtra, y la gestiona la página del catálogo.
 */
export type CategoriaCatalogo = 'en-linea' | 'presenciales' | 'laminas' | 'marca' | 'web';

export function categoriaDe(producto: Producto): CategoriaCatalogo {
  switch (producto.tipo) {
    case 'taller-en-linea':
      return 'en-linea';
    case 'taller-presencial':
      return 'presenciales';
    case 'lamina':
      return 'laminas';
    case 'servicio':
      return producto.area;
  }
}

/** Temática del producto si es un taller y la tiene; si no, null. */
export function tematicaDe(producto: Producto): Tematica | null {
  return producto.tipo === 'taller-en-linea' || producto.tipo === 'taller-presencial'
    ? (producto.tematica ?? null)
    : null;
}

/** Rótulo de tarjeta y ficha: «Taller presencial · Stop motion» (o solo el tipo si no hay temática). */
export function rotuloDe(producto: Producto): string {
  const tematica = tematicaDe(producto);
  return tematica ? `${ETIQUETA_TIPO[producto.tipo]} · ${ETIQUETA_TEMATICA[tematica]}` : ETIQUETA_TIPO[producto.tipo];
}
