import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Etiqueta } from './etiqueta';

describe('Etiqueta', () => {
  let fixture: ComponentFixture<Etiqueta>;
  const boton = (): HTMLButtonElement => fixture.nativeElement.querySelector('button');

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Etiqueta] }).compileComponents();
    fixture = TestBed.createComponent(Etiqueta);
    await fixture.whenStable();
  });

  it('por defecto no está activa', () => {
    expect(boton().getAttribute('aria-pressed')).toBe('false');
  });

  it('refleja el estado activo en aria-pressed y en la clase', async () => {
    fixture.componentRef.setInput('activa', true);
    await fixture.whenStable();
    expect(boton().getAttribute('aria-pressed')).toBe('true');
    expect(boton().classList).toContain('activa');
  });
});
