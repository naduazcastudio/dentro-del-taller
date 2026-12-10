import { Component, inject, input, output } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

/**
 * Navegación principal (frames 13 y 14). Un solo componente con dos estados:
 * sin sesión (entrar, crear cuenta) y con sesión (mi cuenta o panel, cerrar sesión).
 */
@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-menu-lateral',
  styleUrl: './menu-lateral.scss',
  templateUrl: './menu-lateral.html',
})
export class MenuLateral {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly abierto = input(false);
  /** Avisa a la cabecera para que cierre el menú (al navegar o al cerrar sesión). */
  readonly cerrar = output<void>();

  protected salir(): void {
    this.auth.logout().subscribe(() => {
      this.cerrar.emit();
      this.router.navigate(['/catalogo']);
    });
  }
}
