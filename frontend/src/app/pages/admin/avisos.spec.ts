import { ProductoAdmin } from '../../core/models/producto-admin';
import { calcularAvisos } from './avisos';

const base = { resumen: '', descripcion: '', imagenes: [], precio: 10, publicado: true };

describe('calcularAvisos', () => {
  const ahora = new Date('2026-12-01T00:00:00Z');

  it('avisa de las láminas con pocas existencias o agotadas', () => {
    const productos: ProductoAdmin[] = [
      { ...base, id: 1, slug: 'a', titulo: 'Abeto', tipo: 'lamina', tamano: 'A4', existencias: 0 },
      { ...base, id: 2, slug: 'b', titulo: 'Ibón', tipo: 'lamina', tamano: 'A4', existencias: 3 },
      { ...base, id: 3, slug: 'c', titulo: 'Pico', tipo: 'lamina', tamano: 'A4', existencias: 40 },
    ];
    const avisos = calcularAvisos(productos, ahora).map((a) => a.texto);
    expect(avisos).toEqual(['Abeto: agotada', 'Ibón: quedan 3 unidades']);
  });

  it('solo avisa de sesiones futuras con pocas plazas', () => {
    const taller: ProductoAdmin = {
      ...base, id: 4, slug: 'd', titulo: 'Animación', tipo: 'taller-presencial',
      duracionHoras: 2, lugar: 'Aula', materialIncluido: true,
      sesiones: [
        { id: 1, fecha: '2026-11-20T10:00:00Z', plazasTotales: 10, plazasLibres: 0 }, // pasada
        { id: 2, fecha: '2026-12-12T10:00:00Z', plazasTotales: 10, plazasLibres: 2 },
        { id: 3, fecha: '2026-12-19T10:00:00Z', plazasTotales: 10, plazasLibres: 9 },
      ],
    };
    const avisos = calcularAvisos([taller], ahora);
    expect(avisos.length).toBe(1);
    expect(avisos[0].texto).toContain('quedan 2 plazas');
  });
});
