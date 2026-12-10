import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BarraBusqueda } from './barra-busqueda';

describe('BarraBusqueda', () => {
  let fixture: ComponentFixture<BarraBusqueda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarraBusqueda],
    }).compileComponents();

    fixture = TestBed.createComponent(BarraBusqueda);
    fixture.componentRef.setInput('etiqueta', 'Buscar en el catálogo');
    await fixture.whenStable();
  });

  it('avisa del texto escrito', () => {
    const campo: HTMLInputElement = fixture.nativeElement.querySelector('input');
    campo.value = 'stop';
    campo.dispatchEvent(new Event('input'));
    expect(fixture.componentInstance.texto()).toBe('stop');
  });

  it('abre y cierra los filtros con aria-expanded', async () => {
    const boton: HTMLButtonElement = fixture.nativeElement.querySelector('app-boton-icono button');
    expect(boton.getAttribute('aria-expanded')).toBe('false');
    boton.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.filtrosAbiertos()).toBe(true);
    expect(boton.getAttribute('aria-expanded')).toBe('true');
  });
});
