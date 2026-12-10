import { categoriaDe, Producto } from './producto';

const base = {
  id: 1,
  slug: 'prueba',
  titulo: 'Prueba',
  resumen: '',
  descripcion: '',
  imagenes: [],
  precio: 10,
};

describe('categoriaDe', () => {
  it('asigna la categoría según el tipo de producto', () => {
    const lamina: Producto = { ...base, tipo: 'lamina', tamano: 'A4', existencias: 40 };
    const taller: Producto = { ...base, tipo: 'taller-en-linea', duracionHoras: 2, nivel: 'iniciacion' };
    expect(categoriaDe(lamina)).toBe('laminas');
    expect(categoriaDe(taller)).toBe('en-linea');
  });

  it('en los servicios usa el área (marca o web)', () => {
    const servicio: Producto = {
      ...base,
      tipo: 'servicio',
      area: 'web',
      incluye: '',
      plazo: '3 semanas',
      formato: 'A medida',
    };
    expect(categoriaDe(servicio)).toBe('web');
  });
});
