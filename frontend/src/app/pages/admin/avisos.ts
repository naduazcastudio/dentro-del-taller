import { PLAZAS_BAJAS, ProductoAdmin, STOCK_BAJO } from '../../core/models/producto-admin';

export interface Aviso {
  texto: string;
  productoId: number;
  tipo: ProductoAdmin['tipo'];
}

/** Avisos del panel: láminas con pocas existencias y sesiones próximas con pocas plazas. */
export function calcularAvisos(productos: ProductoAdmin[], ahora = new Date()): Aviso[] {
  const avisos: Aviso[] = [];

  for (const p of productos) {
    if (p.tipo === 'lamina' && p.existencias <= STOCK_BAJO) {
      avisos.push({
        productoId: p.id,
        tipo: p.tipo,
        texto: p.existencias === 0 ? `${p.titulo}: agotada` : `${p.titulo}: quedan ${p.existencias} unidades`,
      });
    }

    if (p.tipo === 'taller-presencial') {
      for (const s of p.sesiones) {
        if (new Date(s.fecha) > ahora && s.plazasLibres <= PLAZAS_BAJAS) {
          const fecha = new Date(s.fecha).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
          avisos.push({
            productoId: p.id,
            tipo: p.tipo,
            texto:
              s.plazasLibres === 0
                ? `${p.titulo} (${fecha}): completa`
                : `${p.titulo} (${fecha}): quedan ${s.plazasLibres} plazas`,
          });
        }
      }
    }
  }

  return avisos;
}
