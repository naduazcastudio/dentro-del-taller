import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { signal } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Cabecera } from './cabecera';

describe('Cabecera', () => {
  let fixture: ComponentFixture<Cabecera>;
  const el = (): HTMLElement => fixture.nativeElement;

  async function crear(haySesion: boolean, esAdmin = false) {
    await TestBed.configureTestingModule({
      imports: [Cabecera],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { haySesion: signal(haySesion), esAdmin: signal(esAdmin) } },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(Cabecera);
    await fixture.whenStable();
  }

  it('el menú empieza cerrado y el botón lo abre', async () => {
    await crear(false);
    const boton: HTMLButtonElement = el().querySelector('app-boton-icono button')!;
    expect(el().querySelector('nav')!.classList).not.toContain('abierto');
    expect(boton.getAttribute('aria-expanded')).toBe('false');

    boton.click();
    await fixture.whenStable();
    expect(el().querySelector('nav')!.classList).toContain('abierto');
    expect(boton.getAttribute('aria-expanded')).toBe('true');
    expect(boton.getAttribute('aria-label')).toBe('Cerrar el menú');
  });

  it('sin sesión ofrece entrar y crear cuenta', async () => {
    await crear(false);
    expect(el().textContent).toContain('Iniciar sesión');
    expect(el().textContent).toContain('Crear cuenta');
  });

  it('la administradora ve el enlace a su panel', async () => {
    await crear(true, true);
    expect(el().textContent).toContain('Panel de administración');
    expect(el().textContent).not.toContain('Mi cuenta');
  });
});
