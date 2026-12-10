import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Producto } from '../../../core/models/producto';
import { TarjetaCatalogo } from './tarjeta-catalogo';

const lamina: Producto = {
  id: 1,
  tipo: 'lamina',
  slug: 'lamina-abeto',
  titulo: 'Lámina Abeto',
  resumen: 'Ilustración del Pirineo.',
  descripcion: '',
  imagenes: [{ id: 1, ruta: '/abeto.webp', textoAlternativo: 'Abeto nevado' }],
  precio: 18,
  tamano: 'A4',
  existencias: 40,
};

describe('TarjetaCatalogo', () => {
  let fixture: ComponentFixture<TarjetaCatalogo>;
  const el = (): HTMLElement => fixture.nativeElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaCatalogo],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(TarjetaCatalogo);
    fixture.componentRef.setInput('producto', lamina);
    await fixture.whenStable();
  });

  it('muestra el tipo, el título y el resumen', () => {
    expect(el().querySelector('.tipo')?.textContent).toContain('Obra gráfica');
    expect(el().querySelector('h2')?.textContent).toContain('Lámina Abeto');
    expect(el().querySelector('.resumen')?.textContent).toContain('Ilustración del Pirineo.');
  });

  it('enlaza con la ficha del producto', () => {
    expect(el().querySelector('a')?.getAttribute('href')).toBe('/ficha/lamina-abeto');
  });

  it('la imagen lleva su texto alternativo', () => {
    expect(el().querySelector('img')?.getAttribute('alt')).toBe('Abeto nevado');
  });
});
