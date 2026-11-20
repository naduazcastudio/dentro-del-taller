# core/

**Lo que no se ve:** datos, comunicación con la API y reglas de acceso.
Aquí no hay componentes ni HTML.

## Qué hay dentro

```
core/
  models/         → interfaces y tipos de TypeScript
  services/       → servicios que hablan con la API o guardan estado
  guards/         → quién puede entrar en cada ruta
  interceptors/   → lo que se añade o se revisa en cada petición HTTP
```

### models/
- `Producto` (con su `tipo` y su `categoria` por separado)
- `Usuario`, `Pedido`, `ArticuloCarrito`, `Resena`, `Leccion`…

### services/
| Servicio | Para qué | Entrega |
|---|---|---|
| `AuthService` | Sesión, usuario conectado y rol | 3 |
| `CatalogoService` | Lista de productos y ficha por `slug` | 3 |
| `CarritoService` | Artículos del carrito y contador de la cabecera | 3 (si da tiempo) |
| `PedidosService` | Crear pedidos y consultar los propios | 3–4 |
| `ResenasService` | Enviar y listar reseñas | 4 |
| Servicios de admin | CRUD de productos, moderación, stock bajo | 3–4 |

### guards/
- `authGuard`: área personal (`/mi-cuenta`, `/carrito`…)
- `adminGuard`: todo lo que cuelga de `/admin`

### interceptors/
- Autenticación: añade el token o las credenciales a cada petición.
- Errores: un 401 lleva al inicio de sesión y un 403 a la página de compra.

## Reglas
- Los componentes **nunca** llaman a la API directamente: siempre pasan por un servicio.
- `core/` no importa nada de `ui/`, `layout/` ni `paginas/`.

**Memoria:** 2.2.1 (arquitectura), 2.2.2 (modelo de datos), 2.3.2 (autenticación y roles).
