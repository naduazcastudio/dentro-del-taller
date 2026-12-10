import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Icono } from './icono';

describe('Icono', () => {
  let component: Icono;
  let fixture: ComponentFixture<Icono>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Icono],
    }).compileComponents();

    fixture = TestBed.createComponent(Icono);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('nombre', 'cesta');
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('apunta al símbolo del sprite con una ruta absoluta', () => {
    const use: SVGUseElement = fixture.nativeElement.querySelector('use');
    expect(use.getAttribute('href')).toBe('/iconos.svg#cesta');
  });

  it('queda oculto para los lectores de pantalla', () => {
    const svg: SVGElement = fixture.nativeElement.querySelector('svg');
    expect(svg.getAttribute('aria-hidden')).toBe('true');
  });
});
