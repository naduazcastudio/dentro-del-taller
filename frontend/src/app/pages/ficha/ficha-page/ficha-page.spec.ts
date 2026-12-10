import { HttpErrorResponse } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { Producto } from '../../../core/models/producto';
import { CatalogoService } from '../../../core/services/catalogo.service';
import { FichaPage } from './ficha-page';

const base = { id: 1, resumen: '', descripcion: 'Descripción', imagenes: [], precio: 300 };

async function crear(respuesta: Observable<Producto>): Promise<ComponentFixture<FichaPage>> {
  await TestBed.configureTestingModule({
    imports: [FichaPage],
    providers: [provideRouter([]), { provide: CatalogoService, useValue: { obtener: () => respuesta } }],
  }).compileComponents();
  const fixture = TestBed.createComponent(FichaPage);
  fixture.componentRef.setInput('slug', 'prueba');
  await fixture.whenStable();
  return fixture;
}

describe('FichaPage', () => {
  it('muestra el título del producto en el h1', async () => {
    const lamina: Producto = { ...base, slug: 'prueba', titulo: 'Lámina Abeto', tipo: 'lamina', tamano: 'A4', existencias: 3 };
    const fixture = await crear(of(lamina));
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Lámina Abeto');
  });

  it('en un servicio muestra el precio «desde» y qué incluye', async () => {
    const servicio: Producto = {
      ...base, slug: 'prueba', titulo: 'Diseño de marca', tipo: 'servicio',
      area: 'marca', incluye: 'Manual de marca', plazo: '3 semanas', formato: 'A medida',
    };
    const fixture = await crear(of(servicio));
    const texto: string = fixture.nativeElement.textContent;
    expect(texto).toContain('Desde');
    expect(texto).toContain('Manual de marca');
    expect(texto).toContain('Solicitar presupuesto');
  });

  it('si la API responde 404 muestra «no encontrado»', async () => {
    const fixture = await crear(throwError(() => new HttpErrorResponse({ status: 404 })));
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('No hemos encontrado');
  });

  it('si la API falla por otro motivo ofrece reintentar', async () => {
    const fixture = await crear(throwError(() => new HttpErrorResponse({ status: 500 })));
    expect(fixture.nativeElement.querySelector('[role="alert"]')).toBeTruthy();
  });
});
