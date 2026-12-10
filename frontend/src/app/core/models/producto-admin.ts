import { Producto, TipoProducto } from './producto';

/** Producto que ve la administradora */
export type ProductoAdmin = Producto & { publicado: boolean };

/** Nombre en plural de cada tipo, para los títulos */
export const TIPO_PLURAL: Record<TipoProducto, string> = {
  'taller-en-linea': 'Talleres en línea',
  'taller-presencial': 'Talleres presenciales',
  lamina: 'Láminas',
  servicio: 'Servicios',
};

export const TIPOS: TipoProducto[] = ['taller-en-linea', 'taller-presencial', 'lamina', 'servicio'];

/** Umbrales de los avisos del panel. */
export const STOCK_BAJO = 5;
export const PLAZAS_BAJAS = 3;
