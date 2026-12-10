import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Boton } from './boton';

@Component({
  imports: [Boton],
  template: `
    <button type="button" appBoton id="primario">Añadir</button>
    <a appBoton variante="secundaria" href="/catalogo" id="secundario">Ver catálogo</a>
    <button type="submit" appBoton completo id="completo">Entrar</button>
  `,
})
class Prueba {}

describe('Boton', () => {
  let fixture: ComponentFixture<Prueba>;
  const el = (id: string): HTMLElement => fixture.nativeElement.querySelector(`#${id}`);

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Prueba] }).compileComponents();
    fixture = TestBed.createComponent(Prueba);
    await fixture.whenStable();
  });

  it('aplica la clase base y la variante primaria por defecto', () => {
    expect(el('primario').classList).toContain('boton');
    expect(el('primario').classList).not.toContain('boton--secundaria');
  });

  it('aplica la variante secundaria y conserva el enlace', () => {
    expect(el('secundario').classList).toContain('boton--secundaria');
    expect(el('secundario').tagName).toBe('A');
    expect(el('secundario').getAttribute('href')).toBe('/catalogo');
  });

  it('acepta completo como atributo sin valor', () => {
    expect(el('completo').classList).toContain('boton--completo');
  });
});
