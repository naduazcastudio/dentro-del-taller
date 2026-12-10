import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { Usuario } from '../../../core/models/usuario';
import { AuthService } from '../../../core/services/auth.service';
import { IniciarSesionPage } from './iniciar-sesion-page';

const admin: Usuario = { id: 1, nombre: 'Nadia', email: 'admin@x.test', rol: 'admin', aceptaComunicaciones: false };

describe('IniciarSesionPage', () => {
  let fixture: ComponentFixture<IniciarSesionPage>;
  let login: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    login = vi.fn(() => of(admin));
    await TestBed.configureTestingModule({
      imports: [IniciarSesionPage],
      providers: [provideRouter([]), { provide: AuthService, useValue: { login } }],
    }).compileComponents();
    fixture = TestBed.createComponent(IniciarSesionPage);
    await fixture.whenStable();
  });

  const enviar = async () => {
    fixture.nativeElement.querySelector('form').dispatchEvent(new Event('submit'));
    await fixture.whenStable();
  };

  it('si se envía vacío, marca los campos y muestra los mensajes', async () => {
    await enviar();
    const email: HTMLInputElement = fixture.nativeElement.querySelector('#email');
    expect(email.getAttribute('aria-invalid')).toBe('true');
    expect(email.getAttribute('aria-describedby')).toBe('email-error');
    expect(fixture.nativeElement.textContent).toContain('Escribe tu correo electrónico.');
    expect(login).not.toHaveBeenCalled();
  });

  it('con datos válidos inicia sesión y lleva a la administradora a su panel', async () => {
    const navegar = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const escribir = (id: string, valor: string) => {
      const input: HTMLInputElement = fixture.nativeElement.querySelector(id);
      input.value = valor;
      input.dispatchEvent(new Event('input'));
    };
    escribir('#email', 'admin@x.test');
    escribir('#password', 'password');
    await enviar();

    expect(login).toHaveBeenCalledWith('admin@x.test', 'password');
    expect(navegar).toHaveBeenCalledWith('/admin');
  });
});
