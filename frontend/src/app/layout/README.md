# layout/

**El marco de la app**: lo que se pinta una sola vez alrededor de todas las páginas.
Las páginas se cargan en medio, dentro del `<router-outlet>`.

## Qué hay dentro

| Componente | Qué hace | Frames |
|---|---|---|
| `cabecera` | Logo, carrito con contador y botón de menú | todos |
| `menu-lateral` | Navegación principal. **Un solo componente** con dos estados: con sesión y sin sesión | 13, 14 |

## Reglas
- Puede usar piezas de `ui/` (`boton-icono`, `insignia`, `icono`).
- Lee los datos directamente de los servicios de `core/`, sin recibirlos por `input`:
  - el contador del carrito, de `CarritoService`;
  - si hay sesión y qué rol tiene el usuario, de `AuthService`.
- No importa nada de `paginas/`.

**Memoria:** 2.1.5 (arquitectura de la información: navegación global).
