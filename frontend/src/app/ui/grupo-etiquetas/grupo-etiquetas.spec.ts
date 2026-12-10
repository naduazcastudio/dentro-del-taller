import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GrupoEtiquetas } from './grupo-etiquetas';

describe('GrupoEtiquetas', () => {
  let component: GrupoEtiquetas;
  let fixture: ComponentFixture<GrupoEtiquetas>;
  const botones = (): HTMLButtonElement[] => [...fixture.nativeElement.querySelectorAll('button')];

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [GrupoEtiquetas] }).compileComponents();
    fixture = TestBed.createComponent(GrupoEtiquetas);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('nombre', 'Filtrar por tipo');
    fixture.componentRef.setInput('opciones', [
      { valor: 'todo', texto: 'Todo' },
      { valor: 'laminas', texto: 'Láminas' },
    ]);
    fixture.componentRef.setInput('seleccionada', 'todo');
    await fixture.whenStable();
  });

  it('pinta una etiqueta por opción y marca la seleccionada', () => {
    expect(botones().length).toBe(2);
    expect(botones()[0].getAttribute('aria-pressed')).toBe('true');
    expect(botones()[1].getAttribute('aria-pressed')).toBe('false');
  });

  it('al pulsar una etiqueta cambia la opción seleccionada', async () => {
    botones()[1].click();
    await fixture.whenStable();
    expect(component.seleccionada()).toBe('laminas');
    expect(botones()[1].getAttribute('aria-pressed')).toBe('true');
  });

  it('el grupo tiene nombre accesible', () => {
    const grupo: HTMLElement = fixture.nativeElement.querySelector('[role="group"]');
    expect(grupo.getAttribute('aria-label')).toBe('Filtrar por tipo');
  });
});
