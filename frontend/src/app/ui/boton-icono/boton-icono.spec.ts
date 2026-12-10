import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BotonIcono } from './boton-icono';

describe('BotonIcono', () => {
  let component: BotonIcono;
  let fixture: ComponentFixture<BotonIcono>;
  let boton: () => HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotonIcono],
    }).compileComponents();

    fixture = TestBed.createComponent(BotonIcono);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('icono', 'flecha-volver');
    fixture.componentRef.setInput('etiqueta', 'Volver');
    await fixture.whenStable();
    boton = () => fixture.nativeElement.querySelector('button');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('es un <button> de tipo button con nombre accesible', () => {
    expect(boton().getAttribute('type')).toBe('button');
    expect(boton().getAttribute('aria-label')).toBe('Volver');
  });

  it('no lleva aria-pressed si no se indica pulsado', () => {
    expect(boton().hasAttribute('aria-pressed')).toBe(false);
  });

  it('refleja el estado pulsado en aria-pressed', async () => {
    fixture.componentRef.setInput('pulsado', true);
    await fixture.whenStable();
    expect(boton().getAttribute('aria-pressed')).toBe('true');

    fixture.componentRef.setInput('pulsado', false);
    await fixture.whenStable();
    expect(boton().getAttribute('aria-pressed')).toBe('false');
  });

  it('aplica la variante y el tono como clases', async () => {
    fixture.componentRef.setInput('variante', 'contorno');
    fixture.componentRef.setInput('tono', 'exito');
    await fixture.whenStable();
    expect(boton().classList).toContain('contorno');
    expect(boton().classList).toContain('exito');
  });
});
