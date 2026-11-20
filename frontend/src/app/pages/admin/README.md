# paginas/admin/

Panel de la administradora. Requiere el rol de administradora (`adminGuard`). Se carga con *lazy loading*.

## Rutas
| Ruta | Página | Frames | Entrega |
|---|---|---|---|
| `/admin/gestion` | `panel-admin-page` (pestaña) | 19 | 3 |
| `/admin/actividad` | `panel-admin-page` (pestaña) | 20 | 4 |
| `/admin/productos/:tipo` | `admin-listado-page` | 21, 22, 23 | 3 |
| `/admin/productos/nuevo` | `admin-producto-form-page` | 24 | 3 |
| `/admin/videos` | `admin-videos-page` | 25, 26 (hoja inferior) | 4 |
| `/admin/encargos` | `admin-encargos-page` | 27 | ⚠️ a decidir |

> ⚠️ `/admin/productos/nuevo` y `/admin/productos/:tipo` chocan entre sí: hay que revisar el orden de las rutas o cambiar una de las URL.

## A tener en cuenta
- **Un único listado configurable** para los frames 21–23. Recibe el tipo de producto; el 23 añade la tabla de próximas sesiones.
- El formulario de producto usa el guard `canDeactivate` para avisar si hay cambios sin guardar.

## Componentes de la zona
- `cabecera-seccion-admin` (flecha de volver + título)
- `fila-producto-admin`, `elemento-leccion`, `resena-pendiente`
- `formulario-producto`, `formulario-leccion`

## Usa de otras carpetas
- `ui/`: `boton-flotante`, `barra-busqueda`, `pestanas`, `fila-navegable`, `tabla`, `campo`, `desplegable`, `subir-imagen`, `hoja-inferior`
- `core/`: servicios de admin, `AuthService`

## Pendiente de diseño
- Lista de alumnado (frame 22) y detalle de un encargo (frame 27).

**Memoria:** 2.3.3 (catálogo y panel de administración), 2.3.6 (reseñas).
