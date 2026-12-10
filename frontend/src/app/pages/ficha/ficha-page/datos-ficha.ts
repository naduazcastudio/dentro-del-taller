import { NivelTaller, Producto } from '../../../core/models/producto';

/** Un par etiqueta/valor de los «datos clave» de la ficha (p. ej. Duración / 2 h). */
export interface DatoClave {
  etiqueta: string;
  valor: string;
}

const NIVEL: Record<NivelTaller, string> = {
  iniciacion: 'Iniciación',
  intermedio: 'Intermedio',
  avanzado: 'Avanzado',
};

function horas(valor: number): string {
  return `${valor.toLocaleString('es-ES')} h`;
}

/** Los dos datos clave que muestra la ficha según el tipo de producto. */
export function datosClave(producto: Producto): DatoClave[] {
  switch (producto.tipo) {
    case 'taller-en-linea':
      return [
        { etiqueta: 'Duración', valor: `${horas(producto.duracionHoras)} de vídeo` },
        { etiqueta: 'Nivel', valor: NIVEL[producto.nivel] },
      ];
    case 'taller-presencial': {
      const edad =
        producto.edadMinima && producto.edadMaxima
          ? `${producto.edadMinima}–${producto.edadMaxima} años`
          : 'Todas las edades';
      return [
        { etiqueta: 'Duración', valor: horas(producto.duracionHoras) },
        { etiqueta: 'Edad', valor: edad },
      ];
    }
    case 'lamina':
      return [
        { etiqueta: 'Tamaño', valor: producto.tamano },
        {
          etiqueta: 'Disponibles',
          valor: producto.existencias > 0 ? `${producto.existencias}` : 'Agotada',
        },
      ];
    case 'servicio':
      return [
        { etiqueta: 'Plazo', valor: producto.plazo },
        { etiqueta: 'Formato', valor: producto.formato },
      ];
  }
}

/** Texto de la acción principal y si se puede realizar ahora. */
export function accionPrincipal(producto: Producto): { texto: string; disponible: boolean } {
  switch (producto.tipo) {
    case 'taller-en-linea':
      return { texto: 'Añadir al carrito', disponible: true };
    case 'lamina':
      return producto.existencias > 0
        ? { texto: 'Añadir al carrito', disponible: true }
        : { texto: 'Agotada', disponible: false };
    case 'taller-presencial': {
      const hayPlazas = producto.sesiones.some((sesion) => sesion.plazasLibres > 0);
      return hayPlazas
        ? { texto: 'Reservar plaza', disponible: true }
        : { texto: 'Sin plazas disponibles', disponible: false };
    }
    case 'servicio':
      return { texto: 'Solicitar presupuesto', disponible: true };
  }
}
