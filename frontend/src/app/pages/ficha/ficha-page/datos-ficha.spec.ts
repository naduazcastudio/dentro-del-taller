import { Producto } from '../../../core/models/producto';
import { accionPrincipal, datosClave } from './datos-ficha';

const base = { id: 1, slug: 'x', titulo: 'X', resumen: '', descripcion: '', imagenes: [], precio: 10 };

describe('datos de la ficha', () => {
  it('un taller en línea muestra duración y nivel', () => {
    const taller: Producto = { ...base, tipo: 'taller-en-linea', duracionHoras: 1.5, nivel: 'iniciacion' };
    expect(datosClave(taller)).toEqual([
      { etiqueta: 'Duración', valor: '1,5 h de vídeo' },
      { etiqueta: 'Nivel', valor: 'Iniciación' },
    ]);
  });

  it('una lámina sin existencias aparece agotada y no se puede comprar', () => {
    const lamina: Producto = { ...base, tipo: 'lamina', tamano: 'A4', existencias: 0 };
    expect(datosClave(lamina)[1].valor).toBe('Agotada');
    expect(accionPrincipal(lamina).disponible).toBe(false);
  });

  it('un taller presencial sin plazas libres no se puede reservar', () => {
    const taller: Producto = {
      ...base,
      tipo: 'taller-presencial',
      duracionHoras: 2,
      lugar: 'Aula',
      materialIncluido: true,
      sesiones: [{ id: 1, fecha: '2026-12-12T10:00:00Z', plazasTotales: 10, plazasLibres: 0 }],
    };
    expect(accionPrincipal(taller)).toEqual({ texto: 'Sin plazas disponibles', disponible: false });
  });

  it('un servicio invita a pedir presupuesto', () => {
    const servicio: Producto = { ...base, tipo: 'servicio', area: 'marca', incluye: '', plazo: '3 semanas', formato: 'A medida' };
    expect(accionPrincipal(servicio).texto).toBe('Solicitar presupuesto');
  });
});
