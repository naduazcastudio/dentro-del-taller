import { Routes } from '@angular/router';
import { adminGuard, authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Mientras no exista la portada, la raíz lleva al catálogo.
  { path: '', pathMatch: 'full', redirectTo: 'catalogo' },
  {
    path: 'catalogo',
    title: 'Catálogo · Dentro del taller',
    loadComponent: () =>
      import('./pages/catalogo/catalogo-page/catalogo-page').then((m) => m.CatalogoPage),
  },
  {
    path: 'ficha/:slug',
    title: 'Ficha · Dentro del taller',
    loadComponent: () => import('./pages/ficha/ficha-page/ficha-page').then((m) => m.FichaPage),
  },

  // Acceso
  {
    path: 'entrar',
    title: 'Iniciar sesión · Dentro del taller',
    loadComponent: () =>
      import('./pages/acceso/iniciar-sesion-page/iniciar-sesion-page').then((m) => m.IniciarSesionPage),
  },
  {
    path: 'registro',
    title: 'Crear cuenta · Dentro del taller',
    loadComponent: () =>
      import('./pages/acceso/crear-cuenta-page/crear-cuenta-page').then((m) => m.CrearCuentaPage),
  },

  // Área personal: requiere sesión
  {
    path: 'mi-cuenta',
    title: 'Mi cuenta · Dentro del taller',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/cuenta/mi-cuenta-page/mi-cuenta-page').then((m) => m.MiCuentaPage),
  },

  // Panel de administración: solo la administradora
  {
    path: 'admin',
    canActivate: [adminGuard],
    children: [
      {
        path: '',
        title: 'Administración · Dentro del taller',
        loadComponent: () =>
          import('./pages/admin/panel-admin-page/panel-admin-page').then((m) => m.PanelAdminPage),
      },
      {
        // Cada tipo tiene su listado: /admin/productos/lamina, /admin/productos/servicio…
        path: 'productos/:tipo',
        title: 'Productos · Administración · Dentro del taller',
        loadComponent: () =>
          import('./pages/admin/admin-listado-page/admin-listado-page').then((m) => m.AdminListadoPage),
      },
      {
        // Crear un producto del tipo de la URL: /admin/productos/lamina/nuevo
        // Usa la misma página que editar, sin id.
        path: 'productos/:tipo/nuevo',
        title: 'Nuevo producto · Administración · Dentro del taller',
        loadComponent: () =>
          import('./pages/admin/admin-editar-page/admin-editar-page.page').then((m) => m.AdminEditarPagePage),
      },
      {
        // Editar un producto: /admin/productos/lamina/7/editar
        path: 'productos/:tipo/:id/editar',
        title: 'Editar producto · Administración · Dentro del taller',
        loadComponent: () =>
          import('./pages/admin/admin-editar-page/admin-editar-page.page').then((m) => m.AdminEditarPagePage),
      },
    ],
  },

  // Provisional hasta crear la página 404.
  { path: '**', redirectTo: 'catalogo' },
];
