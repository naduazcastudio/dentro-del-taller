# paginas/catalogo/

Portada y listado de productos. Ruta: `/` (o `/catalogo`). Frame **01**. Entrega **3**.

## Qué hay dentro
| Pieza | Tipo | Qué hace |
|---|---|---|
| `catalogo-page` | Página | Pide los productos, guarda el texto de búsqueda y la etiqueta activa, y calcula la lista filtrada |
| `portada` | Componente | Imagen, texto y botón «Entra en el taller» |
| `tarjeta-catalogo` | Componente | Tipo, título, descripción, imagen y enlace a la ficha. Se repite con un `@for` |

## Usa de otras carpetas
- `ui/`: `barra-busqueda`, `grupo-etiquetas`, `etiqueta`, `boton`, `boton-icono`, `icono`
- `core/`: `CatalogoService` y el modelo `Producto`

## Pendiente de diseño
- Panel de filtros (¿en qué se diferencia de las etiquetas?)
