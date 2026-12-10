import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Boton } from '../../../ui/boton/boton';
import { mensajeDeError, rutaSegura } from '../mensajes-error';

/** Inicio de sesión (frame 09). Formulario reactivo con validación accesible. */
@Component({
  imports: [ReactiveFormsModule, RouterLink, Boton],
  selector: 'app-iniciar-sesion-page',
  styleUrl: '../acceso.scss',
  templateUrl: './iniciar-sesion-page.html',
})
export class IniciarSesionPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);

  /** ?volver=/mi-cuenta: adónde ir después de iniciar sesión. */
  readonly volver = input<string>();

  protected readonly formulario = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  protected readonly enviando = signal(false);
  protected readonly error = signal<string | null>(null);
  private enviado = false;

  protected invalido(campo: 'email' | 'password'): boolean {
    const control = this.formulario.controls[campo];
    return control.invalid && (control.touched || this.enviado);
  }

  protected enviar(): void {
    this.enviado = true;
    this.error.set(null);

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      enfocarPrimerError(this.elemento.nativeElement);
      return;
    }

    const { email, password } = this.formulario.getRawValue();
    this.enviando.set(true);
    this.auth.login(email, password).subscribe({
      next: (usuario) => {
        const destino = rutaSegura(this.volver()) ?? (usuario.rol === 'admin' ? '/admin' : '/mi-cuenta');
        this.router.navigateByUrl(destino);
      },
      error: (error) => {
        this.enviando.set(false);
        this.error.set(mensajeDeError(error));
      },
    });
  }
}

/** Lleva el foco al primer campo con error, para que se lea su mensaje. */
export function enfocarPrimerError(contenedor: HTMLElement): void {
  setTimeout(() => contenedor.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
}
