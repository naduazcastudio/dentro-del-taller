# paginas/ficha/

Detalle de un producto. Ruta: `/ficha/:slug`. Frames **02, 03, 04, 05, 29** y **15** (modal). Entrega **3**.

> **Una sola página para todos los tipos** (taller en línea, taller presencial, lámina, servicio).
> Lo que cambia según el tipo se resuelve con `@switch` dentro de la misma página.

## Qué hay dentro
| Pieza | Qué hace |
|---|---|
| `ficha-page` | Carga el producto por `slug` y decide qué secciones mostrar según su tipo |
| `galeria-imagenes` | Imagen principal (una o varias) |
| `cabecera-ficha` | Tipo + título + botón Guardar |
| `datos-clave` | Dos pares etiqueta/valor (Duración/Nivel, Fecha/Plazas, Tamaño/Disponibles, Plazo/Formato) |
| `informacion-practica` | Lugar, material y grupo (solo talleres presenciales, frame 29) |
| `lista-resenas` y `resena` | Reseñas publicadas |
| `carrusel` y `tarjeta-mini` | «También te puede interesar» |

## Usa de otras carpetas
- `ui/`: `boton`, `titulo-seccion`, `valoracion`, `dialogo` (aviso «Cuenta necesaria»)
- `core/`: `CatalogoService`, `CarritoService`, `AuthService`

## A tener en cuenta
- Si `carrusel` o `tarjeta-mini` se acaban usando en otra zona, se mueven a `ui/`.
