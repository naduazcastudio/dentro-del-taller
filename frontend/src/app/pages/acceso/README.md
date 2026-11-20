# paginas/acceso/

Entrar, crear cuenta y recuperar la contraseña. Entrega **3**.

## Rutas
| Ruta | Página | Frames |
|---|---|---|
| `/entrar` | `iniciar-sesion-page` | 09 |
| `/registro` | `crear-cuenta-page` | 28 |
| `/recuperar` | `recuperar-contrasena-page` | **sin diseñar** |

## A tener en cuenta
- Formularios reactivos con validadores propios (por ejemplo, que las contraseñas coincidan).
- Los mensajes de error se enlazan al campo con `aria-describedby`.

## Usa de otras carpetas
- `ui/`: `campo`, `boton`, `titulo-pagina`
- `core/`: `AuthService`

**Memoria:** 2.3.2 (autenticación y roles).
