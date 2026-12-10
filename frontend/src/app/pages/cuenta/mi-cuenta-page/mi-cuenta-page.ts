import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Boton } from '../../../ui/boton/boton';

/** Área personal (provisional): de momento solo saluda y permite cerrar sesión. */
@Component({
  imports: [Boton],
  selector: 'app-mi-cuenta-page',
  template: `
    <section class="pagina">
      <h1>Hola, {{ auth.usuario()?.nombre }}</h1>
      <p>Aquí encontrarás tus reservas, tu biblioteca y tus pedidos.</p>
      <button type="button" appBoton variante="secundaria" (click)="salir()">Cerrar sesión</button>
    </section>
  `,
  styles: `
    .pagina { max-width: 720px; margin: 0 auto; padding: 32px 24px; }
  `,
})
export class MiCuentaPage {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected salir(): void {
    this.auth.logout().subscribe(() => this.router.navigate(['/catalogo']));
  }
}
