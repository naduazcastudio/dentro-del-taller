import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { Producto } from '../../../core/models/producto';
import { CatalogoService } from '../../../core/services/catalogo.service';
import { CatalogoPage } from './catalogo-page';

const base = { descripcion: '', imagenes: [], precio: 10, resumen: '' };
const productos: Producto[] = [
  { ...base, id: 1, slug: 'a', titulo: 'Lámina', tipo: 'lamina', tamano: 'A4', existencias: 5 },
  { ...base, id: 2, slug: 'b', titulo: 'Taller', tipo: 'taller-en-linea', duracionHoras: 2, nivel: 'iniciacion', tematica: 'stop-motion' },
  { ...base, id: 4, slug: 'd', titulo: 'Taller 2D', tipo: 'taller-en-linea', duracionHoras: 1, nivel: 'iniciacion', tematica: 'animacion-2d' },
  { ...base, id: 3, slug: 'c', titulo: 'Web', tipo: 'servicio', area: 'web', incluye: '', plazo: '', formato: '' },
];

async function crear(servicio: Partial<CatalogoService>): Promise<ComponentFixture<CatalogoPage>> {
  await TestBed.configureTestingModule({
    imports: [CatalogoPage],
    providers: [provideRouter([]), { provide: CatalogoService, useValue: servicio }],
  }).compileComponents();
  const fixture = TestBed.createComponent(CatalogoPage);
  await fixture.whenStable();
  return fixture;
}

describe('CatalogoPage', () => {
  it('muestra una tarjeta por producto', async () => {
    const fixture = await crear({ listar: () => of(productos) });
    expect(fixture.nativeElement.querySelectorAll('app-tarjeta-catalogo').length).toBe(4);
  });

  it('filtra por categoría al pulsar una etiqueta', async () => {
    const fixture = await crear({ listar: () => of(productos) });
    const etiquetas: HTMLButtonElement[] = [...fixture.nativeElement.querySelectorAll('app-etiqueta button')];
    etiquetas.find((b) => b.textContent?.includes('Láminas'))!.click();
    await fixture.whenStable();

    const tarjetas = fixture.nativeElement.querySelectorAll('app-tarjeta-catalogo');
    expect(tarjetas.length).toBe(1);
    expect(fixture.nativeElement.querySelector('.recuento').textContent).toContain('1 producto');
  });

  it('filtra los talleres por temática desde el botón de filtros', async () => {
    const fixture = await crear({ listar: () => of(productos) });
    fixture.nativeElement.querySelector('app-barra-busqueda app-boton-icono button').click();
    await fixture.whenStable();

    const etiquetas: HTMLButtonElement[] = [...fixture.nativeElement.querySelectorAll('app-etiqueta button')];
    etiquetas.find((b) => b.textContent?.includes('Stop motion'))!.click();
    await fixture.whenStable();

    const tarjetas = fixture.nativeElement.querySelectorAll('app-tarjeta-catalogo');
    expect(tarjetas.length).toBe(1);
    expect(tarjetas[0].textContent).toContain('Stop motion');
  });

  it('busca sin distinguir mayúsculas ni acentos', async () => {
    const fixture = await crear({ listar: () => of(productos) });
    const campo: HTMLInputElement = fixture.nativeElement.querySelector('app-barra-busqueda input');
    campo.value = 'LAMINA';
    campo.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    const tarjetas = fixture.nativeElement.querySelectorAll('app-tarjeta-catalogo');
    expect(tarjetas.length).toBe(1);
    expect(tarjetas[0].textContent).toContain('Lámina');
  });

  it('muestra todas las temáticas en el panel de filtros', async () => {
    const fixture = await crear({ listar: () => of(productos) });
    fixture.nativeElement.querySelector('app-barra-busqueda app-boton-icono button').click();
    await fixture.whenStable();

    const panel: HTMLElement = fixture.nativeElement.querySelector('#filtros-catalogo');
    expect(panel.textContent).toContain('Juegos de mesa');
    expect(panel.textContent).toContain('IA y ética');
  });

  it('avisa si la búsqueda no encuentra nada', async () => {
    const fixture = await crear({ listar: () => of(productos) });
    const campo: HTMLInputElement = fixture.nativeElement.querySelector('app-barra-busqueda input');
    campo.value = 'acuarela';
    campo.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('No hay resultados para «acuarela»');
  });

  it('muestra un aviso con opción de reintentar si la API falla', async () => {
    const fixture = await crear({ listar: () => throwError(() => new Error('sin conexión')) });
    expect(fixture.nativeElement.querySelector('[role="alert"]')).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Reintentar');
  });
});
