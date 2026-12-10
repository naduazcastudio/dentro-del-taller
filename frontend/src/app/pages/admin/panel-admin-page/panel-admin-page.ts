import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TipoProducto } from '../../../core/models/producto';
import { ProductoAdmin, TIPO_PLURAL, TIPOS } from '../../../core/models/producto-admin';
import { AdminProductosService } from '../../../core/services/admin-productos.service';
import { AuthService } from '../../../core/services/auth.service';
import { calcularAvisos } from '../avisos';

/** Panel de gestión (frame 19): resumen del catálogo por tipo y avisos de stock y plazas. */
@Component({
  imports: [RouterLink],
  selector: 'app-panel-admin-page',
  styleUrl: '../admin.scss',
  templateUrl: './panel-admin-page.html',
})
export class PanelAdminPage {
  protected readonly auth = inject(AuthService);
  private readonly productos = signal<ProductoAdmin[]>([]);
  protected readonly estado = signal<'cargando' | 'listo' | 'error'>('cargando');

  protected readonly secciones = computed(() =>
    TIPOS.map((tipo: TipoProducto) => {
      const delTipo = this.productos().filter((p) => p.tipo === tipo);
      return {
        tipo,
        nombre: TIPO_PLURAL[tipo],
        total: delTipo.length,
        ocultos: delTipo.filter((p) => !p.publicado).length,
      };
    }),
  );

  protected readonly avisos = computed(() => calcularAvisos(this.productos()));

  constructor() {
    inject(AdminProductosService)
      .listar()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (productos) => {
          this.productos.set(productos);
          this.estado.set('listo');
        },
        error: () => this.estado.set('error'),
      });
  }
}
