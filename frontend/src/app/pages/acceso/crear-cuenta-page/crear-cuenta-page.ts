import { Component, ElementRef, inject, input, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Boton } from '../../../ui/boton/boton';
import { enfocarPrimerError } from '../iniciar-sesion-page/iniciar-sesion-page';
import { mensajeDeError, rutaSegura } from '../mensajes-error';

/** Validador de grupo: la confirmación debe coincidir con la contraseña. */
export const contrasenasCoinciden: ValidatorFn = (grupo: AbstractControl): ValidationErrors | null => {
  const password = grupo.get('password')?.value;
  const confirmacion = grupo.get('password_confirmation')?.value;
  return confirmacion && password !== confirmacion ? { noCoinciden: true } : null;
};

type Campo = 'nombre' | 'email' | 'password' | 'password_confirmation';

/** Crear cuenta (frame 28). Toda cuenta nueva es de cliente. */
@Component({
  imports: [ReactiveFormsModule, RouterLink, Boton],
  selector: 'app-crear-cuenta-page',
  styleUrl: '../acceso.scss',
  templateUrl: './crear-cuenta-page.html',
})
export class CrearCuentaPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly volver = input<string>();

  protected readonly formulario = inject(FormBuilder).nonNullable.group(
    {
      nombre: ['', [Validators.required, Validators.maxLength(255)]],
      email: ['', [Validators.required, Validators.email]],
      // Mínimo 8 caracteres, con al menos una letra y un número (igual que en la API).
      password: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/)]],
      password_confirmation: ['', Validators.required],
      aceptaComunicaciones: [false],
    },
    { validators: contrasenasCoinciden },
  );

  protected readonly enviando = signal(false);
  protected readonly error = signal<string | null>(null);
  private enviado = false;

  protected invalido(campo: Campo): boolean {
    const control = this.formulario.controls[campo];
    const visible = control.touched || this.enviado;
    if (campo === 'password_confirmation') {
      return visible && (control.invalid || this.formulario.hasError('noCoinciden'));
    }
    return visible && control.invalid;
  }

  protected enviar(): void {
    this.enviado = true;
    this.error.set(null);

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      enfocarPrimerError(this.elemento.nativeElement);
      return;
    }

    this.enviando.set(true);
    this.auth.registro(this.formulario.getRawValue()).subscribe({
      next: () => this.router.navigateByUrl(rutaSegura(this.volver()) ?? '/mi-cuenta'),
      error: (error) => {
        this.enviando.set(false);
        this.error.set(mensajeDeError(error));
      },
    });
  }
}
